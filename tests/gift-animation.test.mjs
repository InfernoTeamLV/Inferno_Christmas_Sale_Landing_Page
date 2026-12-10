import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

function setup(reduced, readyState = "complete") {
  const handlers = {};
  const source = { media: "not all" };
  const toggle = {
    hidden: true,
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    addEventListener: (event, handler) => {
      handlers[event] = handler;
    }
  };
  runInNewContext(
    readFileSync(new URL("../src/gift-animation.js", import.meta.url), "utf8"),
    {
      document: {
        readyState,
        querySelector: (selector) => (selector === "#gift-motion" ? source : toggle)
      },
      window: {
        addEventListener: (event, handler) => {
          handlers[event] = handler;
        },
        matchMedia: () => ({
          matches: reduced,
          addEventListener: (event, handler) => {
            handlers[event] = handler;
          }
        })
      }
    }
  );
  return { handlers, source, toggle };
}

test("animation waits for page load, then supports pause and replay", () => {
  const { handlers, source, toggle } = setup(false, "loading");
  assert.equal(source.media, "not all");
  assert.equal(toggle.hidden, true);
  handlers.load();
  assert.equal(source.media, "all");
  assert.equal(toggle.hidden, false);
  assert.equal(toggle.attributes["aria-label"], "Pause animation");
  assert.equal(toggle.attributes["data-paused"], "false");
  handlers.click();
  assert.equal(source.media, "not all");
  assert.equal(toggle.attributes["aria-label"], "Play animation");
  assert.equal(toggle.attributes["data-paused"], "true");
  assert.equal(toggle.title, "Play animation");
  handlers.click();
  assert.equal(source.media, "all");
});

test("reduced motion starts still, permits explicit play, and stops on preference change", () => {
  const { handlers, source, toggle } = setup(true);
  assert.equal(source.media, "not all");
  assert.equal(toggle.attributes["aria-label"], "Play animation");
  handlers.click();
  assert.equal(source.media, "all");
  handlers.change({ matches: true });
  assert.equal(source.media, "not all");
  assert.equal(toggle.attributes["aria-label"], "Play animation");
  assert.equal(toggle.attributes["data-paused"], "true");
  handlers.change({ matches: false });
  assert.equal(source.media, "not all");
});
