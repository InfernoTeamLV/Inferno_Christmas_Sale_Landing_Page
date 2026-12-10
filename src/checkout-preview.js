// Keep the existing button and dialog. Vendor-specific code belongs exclusively
// in mindbody-checkout.js; this controller never collects payment information.
const buy = document.querySelector(".buy");
const checkout = document.querySelector("#checkout");
const checkoutNote = document.querySelector("#checkout-note");
const checkoutMount = document.querySelector("#mindbody-checkout-mount");
let opening = false;
let request = 0;

function showCheckoutNotice(message) {
  checkoutMount.hidden = true;
  checkout.removeAttribute("data-mindbody");
  checkout.removeAttribute("data-loading");
  checkoutMount.removeAttribute("aria-busy");
  checkoutMount.removeAttribute("aria-hidden");
  checkoutMount.inert = false;
  checkoutNote.textContent = message;
  checkoutNote.hidden = false;
  if (!checkout.open) checkout.showModal();
}

// Keep the native HTML command for progressive enhancement. Prevent its default
// action here so browsers with command support do not open the dialog twice.
buy.addEventListener("click", async (event) => {
  event.preventDefault();
  if (opening || checkout.open) return;
  opening = true;
  const current = ++request;

  try {
    const result = await mindbodyCheckout.open({
      trigger: buy,
      event,
      dialog: checkout,
      mount: checkoutMount,
      note: checkoutNote
    });
    if (current !== request) return;
    if (result?.status === "unconfigured") {
      showCheckoutNotice(
        "Mindbody checkout is not connected yet. Payments are inactive."
      );
    } else if (result?.status === "product-unverified") {
      showCheckoutNotice(
        "Gift card checkout is not available yet. Please try again later."
      );
    } else if (!["launched", "cancelled"].includes(result?.status)) {
      showCheckoutNotice("Mindbody checkout is unavailable. Please try again later.");
    }
  } catch {
    if (current !== request) return;
    // Do not expose vendor errors, sensitive data, or an unverified payment state.
    showCheckoutNotice(
      "Mindbody checkout could not be opened. Please try again later."
    );
  } finally {
    if (current === request) opening = false;
  }
});

checkout.addEventListener("close", () => {
  request++;
  opening = false;
  buy.focus({ preventScroll: true });
});
