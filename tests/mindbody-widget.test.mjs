import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

function setupWidget() {
  const scripts = [];
  const timers = new Map();
  const observers = [];
  const makeNode = (tag) => ({
    tag,
    attributes: {},
    events: {},
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    addEventListener(name, handler) {
      this.events[name] = handler;
    },
    remove() {
      this.removed = true;
    }
  });
  const mount = {
    hidden: true,
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    removeAttribute(name) {
      delete this.attributes[name];
    },
    replaceChildren(...children) {
      this.children = children;
      this.frame = null;
      this.loader = null;
    },
    querySelector(selector) {
      return selector === "iframe" ? this.frame : this.loader;
    }
  };
  const dialog = {
    open: false,
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    removeAttribute(name) {
      delete this.attributes[name];
    },
    showModal() {
      assert.equal(this.open, false);
      this.open = true;
    }
  };
  const note = { textContent: "" };
  const adapter = runInNewContext(
    readFileSync(new URL("../src/mindbody-checkout.js", import.meta.url), "utf8") +
      "\nmindbodyCheckout;",
    {
      MutationObserver: class {
        constructor(callback) {
          this.callback = callback;
          observers.push(this);
        }
        observe() {
          this.connected = true;
        }
        disconnect() {
          this.connected = false;
        }
      },
      document: {
        createElement: makeNode,
        head: { append: (script) => scripts.push(script) }
      },
      window: {
        setTimeout(handler) {
          const id = timers.size + 1;
          timers.set(id, handler);
          return id;
        },
        clearTimeout: (id) => timers.delete(id)
      }
    }
  );
  return {
    adapter,
    scripts,
    mount,
    dialog,
    note,
    timers,
    observers,
    notify() {
      for (const observer of observers) if (observer.connected) observer.callback();
    }
  };
}

test("official embed is loaded only after opening, then reused without duplicate scripts", async () => {
  const f = setupWidget();
  assert.equal(f.scripts.length, 0);
  const pending = f.adapter.open(f);
  assert.equal(f.dialog.open, true);
  assert.equal(f.note.hidden, false);
  assert.match(f.note.textContent, /Loading/);
  assert.equal(f.mount.inert, true);
  assert.equal(f.mount.attributes["aria-busy"], "true");
  assert.equal(f.mount.attributes["aria-hidden"], "true");
  assert.ok("data-loading" in f.dialog.attributes);
  assert.equal(f.mount.hidden, false);
  assert.equal(f.mount.children[0].className, "mindbody-widget");
  assert.equal(f.mount.children[0].attributes["data-widget-type"], "Pricing");
  assert.equal(f.mount.children[0].attributes["data-widget-id"], "c5861322c8");
  assert.equal(
    f.scripts[0].src,
    "https://brandedweb.mindbodyonline.com/embed/widget.js"
  );
  assert.equal(f.scripts[0].async, true);
  f.mount.frame = {}; // Created by Mindbody's loader, never by our adapter.
  f.scripts[0].events.load();
  assert.equal((await pending).status, "launched");
  assert.equal(f.note.hidden, true);
  assert.equal(f.note.textContent, "");
  assert.equal(f.mount.inert, false);
  assert.equal(f.mount.attributes["aria-busy"], undefined);
  assert.equal(f.mount.attributes["aria-hidden"], undefined);
  assert.ok(!("data-loading" in f.dialog.attributes));
  f.dialog.open = false;
  assert.equal((await f.adapter.open(f)).status, "launched");
  assert.equal(f.scripts.length, 1);
  assert.equal(f.timers.size, 0);
  assert.ok(f.observers.every((observer) => !observer.connected));
});

test("the centered loader is replaced only after Mindbody removes its loading indicator", async () => {
  const f = setupWidget();
  let completed = false;
  const pending = f.adapter.open(f).then((result) => {
    completed = true;
    return result;
  });
  f.mount.frame = {};
  f.mount.loader = {};
  f.scripts[0].events.load();
  await Promise.resolve();
  assert.equal(completed, false);
  assert.equal(f.note.hidden, false);
  assert.equal(f.mount.inert, true);
  assert.equal(f.timers.size, 1);
  f.mount.loader = null;
  f.notify();
  assert.equal((await pending).status, "launched");
  assert.equal(f.note.hidden, true);
  assert.equal(f.mount.inert, false);
  assert.equal(f.timers.size, 0);
});

test("closing during loading caches a ready widget and reopening does not flash a loader", async () => {
  const f = setupWidget();
  const pending = f.adapter.open(f);
  f.mount.frame = {};
  f.mount.loader = {};
  f.scripts[0].events.load();
  f.dialog.open = false;
  f.mount.loader = null;
  f.notify();
  assert.equal((await pending).status, "cancelled");
  const reopened = f.adapter.open(f);
  assert.equal(f.note.hidden, true);
  assert.ok(!("data-loading" in f.dialog.attributes));
  assert.equal((await reopened).status, "launched");
  assert.equal(f.scripts.length, 1);
});

test("a stalled widget times out after script success and releases loading and observers", async () => {
  const f = setupWidget();
  const pending = f.adapter.open(f);
  f.mount.frame = {};
  f.mount.loader = {};
  f.scripts[0].events.load();
  [...f.timers.values()][0]();
  await assert.rejects(pending, /could not initialize/);
  assert.equal(f.mount.inert, false);
  assert.equal(f.mount.attributes["aria-busy"], undefined);
  assert.ok(!("data-loading" in f.dialog.attributes));
  assert.ok(f.observers.every((observer) => !observer.connected));
  assert.equal(f.mount.children.length, 0);
});

test("loader failure clears partial markup and permits a fresh retry", async () => {
  const f = setupWidget();
  const first = f.adapter.open(f);
  f.scripts[0].events.error();
  await assert.rejects(first, /could not initialize/);
  assert.equal(f.mount.children.length, 0);
  assert.equal(f.scripts[0].removed, true);
  const second = f.adapter.open(f);
  assert.equal(f.scripts.length, 2);
  f.mount.frame = {};
  f.scripts[1].events.load();
  assert.equal((await second).status, "launched");
});

test("missing vendor frame and network timeout do not report a launched checkout", async () => {
  for (const failure of ["missing-frame", "timeout"]) {
    const f = setupWidget();
    const pending = f.adapter.open(f);
    if (failure === "missing-frame") f.scripts[0].events.load();
    else [...f.timers.values()][0]();
    await assert.rejects(pending, /could not initialize/);
    assert.equal(f.timers.size, 0);
  }
});

test("closing during loading cannot reopen the dialog after a loader failure", async () => {
  const f = setupWidget();
  const pending = f.adapter.open(f);
  f.dialog.open = false;
  f.scripts[0].events.error();
  assert.equal((await pending).status, "cancelled");
  assert.equal(f.dialog.open, false);
});
