import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

function setup(open = async () => ({ status: "unconfigured" })) {
  const handlers = {};
  let launches = 0;
  let notices = 0;
  let focused = false;
  const note = { textContent: "" };
  const mount = { hidden: true, removeAttribute() {} };
  const buy = {
    addEventListener: (event, handler) => {
      handlers[event] = handler;
    },
    focus: () => {
      focused = true;
    }
  };
  const checkout = {
    open: false,
    removeAttribute() {},
    showModal() {
      notices++;
      this.open = true;
    },
    addEventListener: (event, handler) => {
      handlers[event] = handler;
    }
  };
  runInNewContext(
    readFileSync(new URL("../src/checkout-preview.js", import.meta.url), "utf8"),
    {
      document: {
        querySelector: (selector) =>
          ({
            ".buy": buy,
            "#checkout": checkout,
            "#checkout-note": note,
            "#mindbody-checkout-mount": mount
          })[selector]
      },
      mindbodyCheckout: {
        open: (context) => {
          launches++;
          return open(context);
        }
      }
    }
  );
  return {
    handlers,
    buy,
    checkout,
    note,
    counts: () => ({ launches, notices, focused })
  };
}

test("missing official configuration shows one inactive notice and restores focus", async () => {
  const fixture = setup();
  let prevented = false;
  const event = {
    preventDefault() {
      prevented = true;
    }
  };
  await Promise.all([fixture.handlers.click(event), fixture.handlers.click(event)]);
  assert.equal(prevented, true);
  assert.equal(fixture.counts().launches, 1);
  assert.equal(fixture.counts().notices, 1);
  assert.match(fixture.note.textContent, /Payments are inactive/);
  fixture.checkout.open = false;
  fixture.handlers.close();
  assert.equal(fixture.counts().focused, true);
  await fixture.handlers.click(event);
  assert.equal(fixture.counts().notices, 2);
});

test("a future supported launcher receives the existing button and event without a second modal", async () => {
  let context;
  const fixture = setup(async (value) => {
    context = value;
    return { status: "launched" };
  });
  const event = { preventDefault() {} };
  await fixture.handlers.click(event);
  assert.equal(context.trigger, fixture.buy);
  assert.equal(context.event, event);
  assert.equal(fixture.counts().notices, 0);
  assert.equal(fixture.note.textContent, "");
});

test("launcher rejection shows a safe recovery notice and allows retry", async () => {
  let calls = 0;
  const fixture = setup(async () => {
    if (++calls === 1) throw new Error("sensitive vendor detail must stay private");
    return { status: "launched" };
  });
  await fixture.handlers.click({ preventDefault() {} });
  assert.match(fixture.note.textContent, /could not be opened/);
  assert.equal(fixture.note.hidden, false);
  assert.doesNotMatch(fixture.note.textContent, /sensitive|paid|success|confirmed/);
  fixture.checkout.open = false;
  await fixture.handlers.click({ preventDefault() {} });
  assert.equal(calls, 2);
  assert.equal(fixture.checkout.open, false);
});

test("unknown adapter outcomes cannot be treated as payment confirmation", async () => {
  for (const result of [undefined, {}, { status: "paid" }, { status: "success" }]) {
    const fixture = setup(async () => result);
    await fixture.handlers.click({ preventDefault() {} });
    assert.match(fixture.note.textContent, /unavailable/);
    assert.equal(fixture.checkout.open, true);
  }
});

test("an unverified gift-card candidate shows the inactive notice", async () => {
  const fixture = setup(async () => ({ status: "product-unverified" }));
  await fixture.handlers.click({ preventDefault() {} });
  assert.equal(fixture.checkout.open, true);
  assert.match(fixture.note.textContent, /not available yet/);
});

test("the official widget records the owner's confirmed product and exact loader", () => {
  const adapter = runInNewContext(
    readFileSync(new URL("../src/mindbody-checkout.js", import.meta.url), "utf8") +
      "\nmindbodyCheckout;"
  );
  assert.equal(adapter.expectedProduct.kind, "gift-card");
  assert.equal(adapter.expectedProduct.faceValue, 100);
  assert.equal(adapter.expectedProduct.purchasePrice, 50);
  const candidate = new URL(adapter.candidate.url);
  assert.equal(candidate.protocol, "https:");
  assert.equal(candidate.hostname, "go.mindbodyonline.com");
  assert.equal(
    candidate.pathname,
    "/book/app/pricing/bus_11AXjPEx2ki2C6Zu1/po_11AXjPEx2ki2BzdaX"
  );
  assert.equal(adapter.candidate.observedSessionCount, 1);
  assert.equal(adapter.candidate.reviewStatus, "owner-confirmed-prepaid-gift-card");
  assert.equal(adapter.widget.type, "Pricing");
  assert.equal(adapter.widget.id, "c5861322c8");
  const loader = new URL(adapter.widget.scriptUrl);
  assert.equal(loader.protocol, "https:");
  assert.equal(loader.hostname, "brandedweb.mindbodyonline.com");
  assert.equal(loader.pathname, "/embed/widget.js");
  assert.equal(adapter.widget.reviewStatus, "owner-confirmed-prepaid-gift-card");
  assert.equal(Object.isFrozen(adapter), true);
});

test("closing a pending checkout ignores stale results and restores the trigger", async () => {
  let finish;
  const fixture = setup(
    () =>
      new Promise((resolve) => {
        finish = resolve;
      })
  );
  const pending = fixture.handlers.click({ preventDefault() {} });
  fixture.handlers.close();
  finish({ status: "unconfigured" });
  await pending;
  assert.equal(fixture.counts().notices, 0);
  assert.equal(fixture.counts().focused, true);
});
