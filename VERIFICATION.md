# Verification

## Responsive checkout popup — December 10, 2026

- Scoped changes to `src/checkout.css`: viewport-bounded width and height,
  content-driven scrolling, 8px phone gutters, and a sticky 44px X row. Increased
  the official widget's minimum frame height within the available viewport so
  its details panel and Continue button fit narrow portrait phones. Mindbody
  retains its own resizing, UI and checkout behavior.
- Live widget checks passed at 320×568, 390×844, 768×1024 and 1440×900 with no
  horizontal popup overflow. At 844×390, tall content scrolls while the X stays
  visible; keyboard scrolling reaches Continue. Both the native product panel
  and existing popup remain dismissible. Escape/Enter dismissal restored focus
  to BUY NOW; cached reopening reused one frame with no loading flash.
- At 320×568 with 200% host text, the popup remained within the viewport, its X
  retained a 44×44px target, and keyboard navigation reached native Continue.
  No application JavaScript errors were logged in the tested flow.
- Mindbody's current consumer cart v2 documentation was checked again. Its
  authentication/cart checkout still opens a new tab. Full payment inside the
  landing-page popup remains unsupported by the supplied integration; no window
  interception, hand-built checkout iframe, identity downgrade or security-policy
  relaxation was introduced. No login details, agreement acceptance or payment
  transaction was submitted. Nothing was deployed.
- Node 24 checks: all 19 tests and the production/offline builds passed. Final
  build: 66.3 KiB core + 157.5 KiB optional GIF, 223.8 KiB combined (211.0 KiB
  with gzip for text). Existing first-party budgets remain satisfied.

## Signed-in Mindbody account review — December 10, 2026

- Read Site Settings: payments through Branded Web and booking through widgets
  are already enabled. No account setting or product was changed.
- Generated the real Gift card link for online-enabled card 400. The actual form
  displays $100 price and one $100 gift card, with recipient/message/send-date
  fields. The manager's preview opens another tab. No personal details, terms
  acceptance, payment data or order was submitted.
- Saved the exact generated code as an inactive reference and documented the
  discounted prepaid-card fields and remaining embedded-checkout limitation in
  [the account review](docs/MINDBODY-ACCOUNT-REVIEW.md). Existing page behavior,
  design, assets and CSP remain unchanged. SHA-256 comparison confirmed all 13
  source, asset and build-script files are unchanged. Documentation/reference
  formatting checks passed. Nothing was deployed.

## Tighter Pricing spacing and bolder X — December 10, 2026

- Reduced the ready popup's space above Pricing by 16px on desktop and phones.
  Kept the close control in its existing position and increased its SVG stroke
  from 2 to 3. Loading-state positioning and the 44px close target are preserved.
- Browser checks passed at desktop, 768px tablet and 320px phone widths, including
  200% root text size, Enter/Escape closing and focus restoration. No horizontal
  overflow. Build, offline export, formatting and source-hash checks passed.
- Only checkout CSS and the X stroke changed in the webpage source. Landing-page
  markup, original CSS, GIF/assets and all JavaScript remain unchanged.

## Popup loading and embedded-checkout review — December 10, 2026

- Added one centered loading status, replaced by the ready widget without leftover
  spacing. Reopening a loaded widget shows content immediately. The status is live,
  unfinished content is inert, and the spinner respects reduced motion.
- All 19 Node 24 checks passed, including waiting for the vendor loader, timeout,
  observer cleanup, safe retry, cancellation and instant cached reopening.
- Live checks confirmed loading centered within 0.5px, actual pricing content
  replacing it, no duplicate scripts, Close/Escape, focus restoration and no
  horizontal overflow at 320px/768px, including 200% root text on the phone fixture.
- Mindbody's current cart v2 documentation and the live Pricing widget confirm
  checkout opens in a separate browser tab. Full checkout inside this popup is
  unsupported by the supplied integration and remains unimplemented. The review
  stopped at cart review; no terms, credentials or payment were submitted.
- The main landing-page HTML, original stylesheet, gift animation logic and media
  are preserved. New core size is 65.4 KiB plus the unchanged 157.5 KiB GIF.
  See [checkout details and vendor documentation](docs/MINDBODY-CHECKOUT.md).

## GIF background replacement — December 10, 2026

- Used the newly supplied background behind the existing sparkle sequence and
  retained real GIF output: nine 414 × 414 frames, 160ms per frame, infinite loop.
  Encoded frames decode to their intended indexed pixels without disposal artifacts.
- Confirmed actual GIF loading, keyboard pause/replay and no overflow at 320px.
  All 16 checks passed, including GIF MIME type and byte-preserving HTTP delivery.
- Current build: 63.0 KiB core, 157.5 KiB deferred animation, 220.5 KiB total,
  210.1 KiB with gzip for text, and a 288.1 KiB offline preview. Budgets unchanged.
- Page text, CSS, checkout and animation JavaScript are unchanged. See
  [background replacement details](docs/GIF-BACKGROUND-UPDATE.md).

## Matching red bow and ribbons — December 10, 2026

- Expanded the recolor to all four wrapping ribbons using the bow's same red,
  with complete coverage of the previously missed bow seams and inner faces.
  Original tag, thin twine, greenery and sparkle positions are preserved. All
  pixels outside the ribbon mask match the source decoded frames before compression.
- Verified nine 414 × 414 frames, 160ms durations and infinite looping. The edited
  GIF is also saved outside the runtime assets; the page uses optimized WebP.
- All 16 Node 24 tests, build and offline export passed. Current sizes are
  61.8 KiB core, 127.9 KiB optional animation, 189.7 KiB total and 179.3 KiB with
  gzip for text. The offline preview is approximately 247.1 KiB.
- Browser checks confirmed the updated animated source, matching red-bow poster,
  keyboard pause/replay and no horizontal overflow on desktop or 320px phones.
- See [saved assets and final image_gen prompt](docs/RED-BOW-EDIT.md).

The checkout and earlier design checks below were performed on December 9, 2026.

## Current Mindbody integration

- Tightened the popup header by placing the X within the existing header space.
  The desktop popup is 56px shorter. At desktop and 320px phone widths, measured
  36px from the X icon to PRICING and 37px below the Mindbody branding. A compact
  phone header keeps the 44px close target clear of the vendor content. Browser
  checks passed for 320px/768px overflow, native product-details dismissal,
  Enter/Escape closing and focus return. Only checkout CSS changed; build and
  offline export passed, with vendor content and integration code preserved.
- Removed the visible checkout heading and ready message at the owner's request.
  The dialog retains an accessible name, with loading/error status shown only when
  needed. Close is now a red SVG X with a 44px target and accessible name.
  Browser checks confirmed mouse/Enter dismissal, Escape, focus restoration and
  no dialog overflow at 320px and 768px. All 16 tests and the build passed again;
  original main-page, stylesheet and asset hashes still match.
- The owner supplied official Pricing widget `c5861322c8` and confirmed a prepaid
  gift card with $100 value and $50 purchase price. BUY NOW now loads that widget
  inside the existing dialog. The inactive states described later are earlier
  preparation history, superseded by this configuration.
- The main-page HTML, original stylesheet and all image bytes match the saved
  pre-integration hashes. Checkout-only sizing and a sticky Close control allow
  the vendor interface to fit without changing the landing-page design.
- Sixteen Node 24 tests passed, covering loading once and only on demand, safe
  failures, timeout/retry, duplicate clicks, cancellation, focus restoration,
  security policy, animation and HTTP restrictions. Build and offline export passed.
- Browser checks passed at 320px, 768px and 1440px without horizontal overflow.
  At 320px with 200% root text size, the dialog has no horizontal overflow, the
  Mindbody frame fits, and closing with Escape restores focus and page scrolling.
  Close, keyboard opening, native product-details dismissal and reopening passed.
- No third-party script or frame exists before activating BUY NOW. Reopening
  reuses a single loader and frame. The 325,488-byte vendor loader and its dependent
  resources are deferred checkout costs outside the first-party asset budget.
- The native product interface displayed the $50 price. Its Continue action opened
  Mindbody's authentication window; the email sign-in screen was reached and closed
  without entering personal information, accepting terms or making a purchase.
- Mindbody's session descriptions remain visible and require vendor/account review
  before public launch. The owner's prepaid setup is confirmed by the owner, not
  independently verified through a payment or issued balance.
- No application JavaScript error was observed. Mindbody emitted two non-fatal
  iframe-resizer deprecation warnings. Its optional eval probe uses a fallback;
  unsafe-eval remains blocked. The CSP allows narrowly scoped vendor resources
  and inline CSS required by its loader. No private API token or payment credential
  was added to frontend code.
- Current build: 69.7 KiB core plus 148.9 KiB deferred animation, 218.6 KiB total
  and 208.1 KiB with gzip for text. Core/animation budgets remain enforced at
  80/160 KiB. The offline review copy is approximately 285.6 KiB; its script hashes
  and embedded local assets were checked. Browser QA used HTTP, not a file URL.
- No publication or deployment occurred. Authentication completion, payments,
  declined/cancelled payment, issued balance, wallets and production headers still
  require authorized validation. See [integration details](docs/MINDBODY-CHECKOUT.md).

The sections below retain the earlier design and implementation checks. Size,
test-count and checkout-status entries there describe those earlier revisions.

## Design and responsive layout

- The initial recreation matched the supplied wireframe's measured geometry at
  1440 × 900. The requested update changes the button label to BUY NOW, replaces
  the artwork with the supplied animation, and adds an image playback control.
- Checked 320 × 568, 390 × 844, 650 × 800, 651 × 800, 768 × 1024, 1024 × 768,
  and 1440 × 900. No horizontal overflow; all supplied images loaded.
- Checked 720 × 450 reflow, equivalent to the CSS viewport of a 1440 × 900
  browser at 200% zoom. Actual browser zoom controls were not exercised.
- Tested 200% root text size at 320px, including the open dialog. Content remains
  reachable by scrolling without horizontal overflow. Tested longer headline and
  offer content on 320px phones and 768px tablets using development-only fixtures.
- Rechecked the updated page at 320 × 568, 768 × 1024, and 1440 × 900. No
  horizontal overflow; the playback control stays within the image with a
  44px-high touch target. Keyboard pause/play and BUY NOW dialog access passed.
- The offer is preserved. The 414px-square gift artwork limits
  large-screen sharpness; a higher-resolution original is the appropriate upgrade.

## Accessibility and interaction

- Native button and dialog retain their accessible names, heading associations,
  description, modal semantics, background inertness, and visible keyboard focus.
- Verified Enter opens the dialog, its Close button receives focus, Escape closes
  it, the Close button closes it, and focus returns to the purchase button.
- Color contrast calculations: body text 9.06:1, button text 9.31:1, and the focus
  outline against the cream background 5.91:1.
- Animation waits for page load. Automated tests verify reduced-motion still
  mode, explicit opt-in playback, pause/replay, and stopping on preference changes.
  The browser check confirmed animated-source selection and the poster on pause.
  Operating-system reduced-motion and forced-colors settings were not manually changed.
- No browser console warnings or errors during the original inactive preview
  interactions. Current vendor diagnostics are recorded above.
- No automated accessibility score, assistive-technology audit, or cross-browser
  certification is claimed. Review Safari/iOS and Android before customer launch.

## Tooling, security, and performance

- Checks passed on a checksum-verified official portable Node 24.24.0 runtime,
  without changing the system runtime. Also passed initially on Node 26.13.1.
- Four focused automated tests passed: preview open/double-open/focus restoration,
  deferred animation/pause/replay, reduced-motion behavior, and HTTP allowed
  methods/files/HEAD/security headers. The Node 24 check workflow and build passed.
- Existing Prettier tooling formatted the isolated project's source and docs;
  no dependency was added. Neighboring application files were not changed.
- The self-contained `preview.html` is approximately 279 KiB. Its embedded CSS/JavaScript
  hashes were checked against its CSP and it has no local asset dependencies.
  Browser QA used the HTTP build; the browser tool does not allow `file:` URLs,
  so direct-file opening was not exercised through that tool.
- The GIF is 767,726 bytes; the animated WebP is 152,494 bytes (80.1% smaller).
  Decoded output has the original nine 414 × 414 frames, each 160ms, looping forever.
- Build: approximately 65.3 KiB core plus 148.9 KiB deferred animation, 214.3 KiB
  total and 206.7 KiB with gzip for text. Separate 80 KiB core and 160 KiB animation
  budgets are enforced. The full asset total increased to include animation; the
  essential assets remain below the original 80 KiB target. Asset size does
  not establish real-user Core Web Vitals or a Lighthouse score.
- The local preview returns a restrictive CSP, MIME-sniffing protection, framing
  protection, referrer policy, permission restrictions, and fingerprinted caching.
  The HTML CSP is enforced independently of HTTP-header support.
- Production HTTP headers, compression, and caching must be verified on the final
  customer-facing host. `_headers` is included for compatible hosts; it is not a
  guarantee that a deployment platform interprets that convention.

## Launch limitations

- Delivered locally with search indexing disabled. No project source was uploaded
  and no Site was published, following the user's local-only selection.
- The supplied official Mindbody widget is now connected for local review.
  No payment attempt was made.
- Session wording review, approved sale terms, final public hosting/domain and
  customer-facing checkout tests are still needed for launch.
- Publication and rollback are independent of TNT and the other campaign projects.

## Icon control update

- Replaced visible playback text with inline SVG play/pause icons. Accessible
  labels and tooltips follow the current action; no image or icon library was added.
- Verified both icon states, 44 × 44px touch target, no overflow at 320px, and
  keyboard pause/play with Enter and Space in the browser. All four Node 24 tests
  and the build passed. The offline preview CSP hashes were rechecked.

- Removed the playback control background, border, and hover fill. The icon
  has a subtle shadow over the artwork; its 44 × 44px target and keyboard focus
  outline remain. Browser checks confirmed transparency, zero border, and keyboard
  playback. Node 24 checks, build, and offline CSP verification passed.

## Red accents

- Added a red playback icon with a fine cream outline for visibility over the
  image. Subtle cranberry accents appear in the eyebrow, headline period, BUY NOW
  underline, dialog top border, and keyboard focus treatment.
- Cranberry text/focus contrast against cream is 5.91:1. Verified transparent icon
  background, 44px touch target, no overflow at 320px/768px, keyboard pause/play,
  checkout dismissal, and focus restoration in the browser. Node 24 checks and
  offline CSP verification passed. No dependencies or additional image assets.

## Logo sizing

- Enlarged the logo to 96 × 96px on tablet/desktop and 80 × 80px on phones.
  Its top spacing is now 20px and 16px respectively. Updated intrinsic dimensions
  preserve its square aspect ratio.
- Browser checks at 1440px, 768px, and 320px confirmed logo dimensions, top
  spacing, loaded artwork, and no horizontal overflow. Node 24 checks and offline
  CSP verification passed.

- Replaced the logo with a lossless WebP containing genuine alpha transparency
  in its former white areas. Verified full alpha range, no visible white pixels,
  and appearance on cream. Current sizing is 96px desktop/tablet and 80px phone;
  top spacing remains 20px/16px. All assets remain within their enforced budgets.
  See [edit details and final prompt](docs/LOGO-TRANSPARENCY.md).

## Mindbody preparation

- Official embed/link was not supplied. The existing BUY NOW button now calls the
  isolated local `mindbody-checkout.js` boundary, which explicitly returns an
  unconfigured state. Checkout stays inactive; no vendor endpoint or payment was
  tested and no deployment was performed.
- Byte hashes confirmed the entire main-page HTML, stylesheet, and every image are
  unchanged from the start of this task. Only checkout functionality, its inactive
  notice, local script loading/build packaging, tests, and documentation changed.
- Eight Node 24 tests passed. Browser checks passed at 320px, 768px, and 1440px
  with no horizontal overflow, one BUY NOW control, loaded images, preserved home
  link, keyboard notice opening, Close/Escape dismissal, focus restoration, working
  animation controls, and no console warnings/errors. No private-key/token pattern
  was found in the frontend scan; no third-party endpoint was added.
- The real gift-card identity, 100 balance, 50 charge, currency, supported on-site
  launch and vendor exit flow remain unverified until the official configuration
  arrives. See [Mindbody setup and activation requirements](docs/MINDBODY-CHECKOUT.md).

## Provided Mindbody Pricing link review

- Visited the supplied product URL and confirmed its $100 Gift Card display name,
  $50 price, Single session / 1 session descriptions, and 60-month expiry label.
  Continue opens a hosted Mindbody email sign-in flow for Pricing. No sign-in or
  transaction was performed. The monetary gift-card balance is still unverified.
- Recorded the URL and observed metadata as an inactive candidate. The adapter
  now returns product-unverified and the existing dialog gives an inactive notice.
  No redirect, iframe, external loader, or new security permission was added.
- Nine Node 24 tests passed, including a navigation trap verifying that this
  unverified candidate cannot launch. Main HTML, CSS and image hashes still match
  the pre-integration baseline; offline CSP hashes and formatting were checked.
