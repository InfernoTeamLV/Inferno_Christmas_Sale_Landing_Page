# Mindbody checkout connection

## Current status

The [signed-in account review](MINDBODY-ACCOUNT-REVIEW.md) supersedes earlier
assumptions about gift-card setup: onsite payments are already enabled, but the
actual $100 gift-card link currently charges $100 and its preview opens another
tab. The generated reference code has been saved without activating it.

The popup now shows one centered loading status while the official widget loads.
It replaces that status with the widget after Mindbody removes its own loader.
Already-loaded widgets reopen without showing a loading state. Loading is announced
to assistive technology; unfinished widget content is temporarily hidden and inert.
The Close control remains available, and the spinner respects reduced motion.

The popup now adapts to the viewport with 8px phone gutters, 16px larger-screen
gutters, dynamic viewport-height and safe-area limits, and scrolling for taller
content. Its 44px sticky close row stays clear of Mindbody's controls. The official
widget retains its content-driven height; a viewport-aware minimum frame height
reserves room for its product-details panel on phones. Short landscape screens
can still require scrolling. The change does not move Mindbody authentication or
cart v2 into the iframe.

**End-to-end checkout inside this popup is not available with the supplied widget.**
Mindbody's [current consumer cart v2 documentation](https://support.mindbodyonline.com/s/article/Consumer-cart-v2-branded-web-tools)
specifies that Pricing widgets and Buy Now links open checkout in a new browser tab.
The live widget was verified to do this on December 10, 2026. There is no supported
inline-checkout option in the supplied embed. Mindbody would need to provide an
official alternative supporting embedded checkout to meet that remaining request.
Do not force the generated cart URL into an iframe or intercept its window handling.

## Gift-card-specific setup to verify

### Received smart-link candidate

The owner supplied another official snippet, preserved in
`integrations/mindbody-pricing-link.html`. It declares `data-type="pricing-link"`
and `healcode-pricing-option-text-link`, with site ID 1601, Mindbody site ID 21712,
service ID 1741 and `data-bw-identity-site="true"`. Those fields identify a pricing
option link; they do not independently establish a prepaid gift-card balance.
The supplied identity flag is preserved, not removed to force a different cart.

The exact normalized markup was tested on an isolated loopback page. No purchase
link rendered. The browser blocked the official HealCode loader with
`ERR_BLOCKED_BY_CLIENT`; a separate read-only download also failed DNS resolution.
This is an environment-level loading failure, not proof that the code is globally
invalid or that its checkout cannot be embedded. No actual checkout behavior or
product details could be verified from this candidate. The live page and its CSP
remain unchanged while the account's Gift card-specific code is obtained.

The current Pricing widget is not the only Branded Web purchase tool. Mindbody's
[Gift card smart-link guide](https://support.mindbodyonline.com/s/article/Gift-cards-in-branded-web-tools)
describes purchasing prepaid gift cards on the business website. Its
[Site Settings guide](https://support.mindbodyonline.com/s/article/Site-Settings-screen-branded-web-tools-formerly-HealCode)
also identifies a payment setting that controls redirection to the consumer store.
These general descriptions coexist with the newer cart v2 documentation requiring
a checkout tab. The generated gift-card link and the account's actual behavior
must be tested; the general descriptions do not prove every account supports a
fully embedded checkout.

Verified setup steps:

1. Sign in to the [Branded Web Manager](https://brandedweb.mindbodyonline.com/users/sign_in).
2. Open **Site Settings > Booking and E-Commerce**. Check **Enable Payments Through
   Widgets** is enabled. Mindbody's gift-card guide also calls this **Enable
   Payments Through Branded Web**.
3. Open **Links** in the top navigation. Set **Link type** to **Gift card**.
4. In **Link target**, select the owner's prepaid $100 gift card sold for $50.
   If the card is absent, check its online-purchase availability in Mindbody's
   **Settings > Pricing > Gift Cards**. Preserve its approved eligibility and terms.
5. Under **Link Appearance**, choose **Text** and set the link text to **BUY NOW**.
6. Review the preview and click **Copy to Clipboard**. Supply the complete generated
   code for integration review, including any script provided with it.

The existing button appearance and page design should be preserved when integrating
the verified code. The signed-in account review has now obtained the generated
Gift card code, but it does not meet the campaign price or requested checkout
location. Mindbody must confirm whether an officially supported embedded gift-card
checkout is available for this account. Do not change global checkout versions or
disable browser security to force the result.

The existing BUY NOW button opens the existing checkout dialog and loads the
owner-supplied official Pricing widget `c5861322c8` on demand. The owner confirmed
the intended prepaid offer: 100 face value and 50 purchase price. The signed-in
review found a separate genuine gift-card entry priced at 100. The existing $50
pricing item has not been independently verified to issue a prepaid $100 balance.
No payment or gift-card issuance transaction was performed.

The landing-page HTML inside `<main>`, original stylesheet, logo/home link, gift
artwork, copy, button appearance, colors and animations are preserved. Additional
CSS is scoped to the active checkout dialog so Mindbody's interface fits phones
and the Close button remains available. No separate pricing section or additional
landing-page purchase button was added. Mindbody's product card is part of its
native checkout UI.

The visible checkout heading and ready message were removed at the owner's request.
The dialog retains its accessible name, and the red X has a 44px target and the
accessible name "Close checkout". Loading and error notices remain available.

No deployment or publication is authorized or performed.

## Native checkout flow

1. BUY NOW opens the checkout dialog and loads the official script once.
2. The official widget renders the selected Christmas offer. The customer selects
   its product card and reviews Mindbody's native product-details interface.
3. Continue opens Mindbody's own cart v2 checkout tab. Sign-in or account creation
   occurs as required within that vendor checkout experience. This documented
   behavior is preserved. Closing that tab exits the checkout attempt.
4. Mindbody owns the remaining identity, payment and confirmation steps. Those
   authenticated/payment steps still require an explicitly scoped test.

The native details panel was opened and dismissed with Escape and its close
button. The outer dialog was closed with Close and Escape, returning focus to
BUY NOW. Reopening reuses one embed and one loader. Closing while the loader is
pending cannot reopen the dialog after a delayed result or failure.

The latest browser test reached the vendor's cart review: the item is displayed at
$50, with $0 tax and $50 due. It still uses a session-based label (now Unlimited
sessions). No further Continue action was taken because that screen states that
continuing accepts its cancellation policy. No credentials, card data, agreement
acceptance or order was submitted. Earlier testing reached its previous email
sign-in experience; Mindbody documents a gradual cart v2 rollout.

## Loading implementation and checks

The existing status element fills the loading popup and centers its spinner and
text horizontally and vertically. The widget retains a real layout width while
hidden, so its native resizing continues to work. A standard MutationObserver
follows the official embed's visible `.iframe-loader` lifecycle; script download
alone does not indicate readiness. This is a DOM integration point that needs a
regression check if Mindbody changes its loader markup, not a checkout/payment event.
The existing 20-second timeout also covers widget initialization. Failure and
cancellation release the busy/inert state and disconnect observers; safe retry and
native focus restoration are preserved.

All 19 Node 24 checks passed. Live checks confirmed replacement by the actual
product content, no loader on cached reopening, Close/Escape and cancellation,
no phone/tablet overflow, and centered loading with 200% text at 320px. The status
box center differed from the popup center by at most half a pixel. The landing
page, gift GIF and playback logic remain unchanged. Nothing was deployed.

## Supplied configuration

- Widget type: Pricing.
- Widget ID: `c5861322c8`.
- Official supplied loader: `https://brandedweb.mindbodyonline.com/embed/widget.js`.
- Reference markup: `integrations/mindbody-pricing.html`, normalized from chat escaping.
- The previously supplied hosted Pricing URL remains recorded for traceability;
  the site does not redirect customers to it automatically.

`src/mindbody-checkout.js` constructs only the supplied div and script. Mindbody
itself creates and manages its iframe. No private SDK method, simulated hidden-card
click, hand-built checkout iframe, payment credential or private API token is used.
`src/checkout-preview.js` owns the existing button, duplicate-click guard, safe
failure notice, cancellation and focus restoration.

## Mindbody's session labels

The widget and its product-details panel still display session-based descriptions.
Those labels come from Mindbody; they are not hidden or rewritten by this site.
The original local Pricing integration remains active and unchanged. The account
review found a distinct genuine gift-card record with the wrong purchase price.
Reconcile the actual product before public launch and confirm its stored-value
balance through an authorized purchase test. A product title and an opened widget
are not proof of card issuance.

If the item is actually a service pricing option, it must be corrected in Mindbody.
For a monetary gift card, use Settings > Pricing > Gift Cards, set a fixed value of
100, set the discounted purchase price to 50, and enable online sales. Preserve
approved eligibility and terms. See [Mindbody's prepaid gift-card instructions](https://support.mindbodyonline.com/s/article/203254203-Prepaid-Gift-Cards?language=en_US).
The [official Gift Cards smart-link option](https://support.mindbodyonline.com/s/article/Intro-to-branded-web-tools?language=en_US)
is the appropriate alternative if the Pricing widget cannot represent the genuine
card correctly. Do not disguise a class pass with its name or CSS.

## Security and performance

No third-party script or iframe is inserted until BUY NOW is activated. The
325,488-byte official loader observed during review and its dependent resources
are optional checkout costs, outside the first-party build budget. No package
dependency was added.

The CSP permits only the provided loader, its verified canonical Mindbody script,
and the Google tag bootstrap requested by the vendor loader. Frames are restricted
to Mindbody's book path, and image permissions cover the vendor's loader and
installation-report origins. Mindbody injects inline styles, so inline styling is
permitted for compatibility; inline JavaScript and unsafe-eval remain blocked.
The vendor's optional eval capability probe is caught by its fallback. HTTP payment
permissions are limited to this site and the official Mindbody frame origin.
Camera, microphone and geolocation remain disabled.

Two non-fatal iframe-resizer deprecation warnings were emitted by Mindbody's loader.
No application JavaScript error was observed in the tested UI flow. Vendor code
was not patched to hide its diagnostics. No analytics IDs were added by this app.

The generated offline copy includes the same script hashes, local styles and
vendor allowlist. Validate the actual checkout through HTTP(S), using the local
server during development. Direct-file checkout was not browser-tested. Hosting
must apply the verified headers; `_headers` alone does not guarantee host support.

## Verification and launch limits

The Node 24 check workflow covers the adapter, deferred/single loading, failures,
timeout, retry, cancellation, safe notices, unknown outcomes, CSP and server
restrictions. Browser checks covered the native product details, sign-in window,
Close/Escape behavior, focus return, and 320px/768px/1440px sizing without horizontal
overflow. The original landing-page and image hashes were compared with their
pre-integration baseline.

Payment success, authentication completion, declined/cancelled payment behavior,
issued gift-card balance, tax/eligibility handling, wallets and production headers
remain unverified. An authorized transaction is required before claiming payments
work. No click, redirect, popup close or query parameter is treated as confirmation.
