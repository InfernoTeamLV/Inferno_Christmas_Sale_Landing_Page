// Load only the exact official embed supplied by the owner. Mindbody creates and
// owns its iframe, product review, sign-in and payment UI; no internal API is used.
const mindbodyCheckout = (() => {
  const loaderUrl = "https://brandedweb.mindbodyonline.com/embed/widget.js";
  const widgetId = "c5861322c8";
  let loading = null;
  let ready = false;

  function loadWidget(mount) {
    if (loading) return loading;
    const widget = document.createElement("div");
    widget.className = "mindbody-widget";
    widget.setAttribute("data-widget-type", "Pricing");
    widget.setAttribute("data-widget-id", widgetId);
    mount.replaceChildren(widget);

    const attempt = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      let scriptLoaded = false;
      let settled = false;
      const cleanup = () => {
        window.clearTimeout(timeout);
        observer.disconnect();
      };
      const fail = () => {
        if (settled) return;
        settled = true;
        cleanup();
        script.remove();
        reject(new Error("Mindbody widget could not initialize"));
      };
      const checkReady = () => {
        if (!scriptLoaded || settled) return;
        if (!mount.querySelector("iframe")) {
          fail();
          return;
        }
        // Follow the official embed's visible loading indicator. Do not inspect
        // its cross-origin document or infer checkout/payment state.
        if (mount.querySelector(".iframe-loader")) return;
        settled = true;
        cleanup();
        resolve();
      };
      const observer = new MutationObserver(checkReady);
      observer.observe(mount, { childList: true, subtree: true });
      const timeout = window.setTimeout(fail, 20000);
      script.src = loaderUrl;
      script.async = true;
      script.addEventListener("error", fail, { once: true });
      script.addEventListener(
        "load",
        () => {
          scriptLoaded = true;
          checkReady();
        },
        { once: true }
      );
      document.head.append(script);
    });
    loading = attempt
      .then(() => {
        ready = true;
      })
      .catch((error) => {
        loading = null;
        mount.replaceChildren();
        throw error;
      });
    return loading;
  }

  return Object.freeze({
    // These are the campaign requirements, not verification of a live product.
    expectedProduct: Object.freeze({
      kind: "gift-card",
      faceValue: 100,
      purchasePrice: 50
    }),

    candidate: Object.freeze({
      url: "https://go.mindbodyonline.com/book/app/pricing/bus_11AXjPEx2ki2C6Zu1/po_11AXjPEx2ki2BzdaX?mbo_src=po-mgmt-copy-link",
      experience: "hosted-pricing",
      reviewStatus: "owner-confirmed-prepaid-gift-card",
      observedTitle: "$100 Gift Card",
      observedPurchasePrice: 50,
      observedSessionCount: 1
    }),

    widget: Object.freeze({
      type: "Pricing",
      id: widgetId,
      scriptUrl: loaderUrl,
      reviewStatus: "owner-confirmed-prepaid-gift-card"
    }),

    // The owner confirmed the actual prepaid gift-card setup in this conversation.
    // A launched UI is never evidence of payment success or an issued card balance.
    async open({ dialog, mount, note }) {
      dialog.setAttribute("data-mindbody", "");
      mount.hidden = false;
      if (!ready) {
        dialog.setAttribute("data-loading", "");
        mount.setAttribute("aria-busy", "true");
        mount.setAttribute("aria-hidden", "true");
        mount.inert = true;
        note.textContent = "Loading Mindbody checkout…";
        note.hidden = false;
      }
      const finishLoading = () => {
        dialog.removeAttribute("data-loading");
        mount.removeAttribute("aria-busy");
        mount.removeAttribute("aria-hidden");
        mount.inert = false;
        note.textContent = "";
        note.hidden = true;
      };
      if (!dialog.open) dialog.showModal();
      try {
        await loadWidget(mount);
        finishLoading();
        return { status: dialog.open ? "launched" : "cancelled" };
      } catch (error) {
        finishLoading();
        if (!dialog.open) return { status: "cancelled" };
        throw error;
      }
    }
  });
})();
