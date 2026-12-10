# Inferno — Under the tree

Independent Christmas gift-card page recreated from the supplied
`Inferno-Evergreen-Edit.html`. The colors, system typography, composition, and offer
are preserved. The requested button label is now **BUY NOW**. The supplied sparkle
GIF now uses the supplied replacement background and retains the existing
414 × 414 animation canvas, sparkle sequence and playback controls.

This project uses static HTML, CSS Grid, fluid type, and small native JavaScript.
There are no runtime or development package dependencies, external fonts,
database, or build framework. Mindbody's official checkout script and dependent
resources load only after BUY NOW is activated. CDN delivery requires
no per-visitor server work. Native dialog and responsive-image compatibility were
checked against [MDN dialog documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)
and [MDN responsive images documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images).
The page delivers a real 161,278-byte GIF, preserving all nine frames, 160ms frame
timing, dimensions and looping. A shared palette and delta frames keep it below
the existing animation budget. See [GIF background update details](docs/GIF-BACKGROUND-UPDATE.md).
The matching 15,062-byte still fallback uses the first composited frame. These prepared assets
need no image-processing package in the website or its normal build.

## Develop and verify

Use Node 24 LTS (`.nvmrc`). The scripts also support later Node releases. No
`npm install` step is necessary; the lockfile records the dependency-free project.
The system's Node installation does not need to change.

This session also verified the build with a checksum-verified portable Node
24.24.0 in `.local/runtime/node.exe`. To use that copy directly, run
`.\.local\runtime\node.exe scripts/build.mjs`, then
`.\.local\runtime\node.exe scripts/serve.mjs`. It is an ignored local tool,
not a site dependency or part of the deployment.

```powershell
cd C:\Users\jaqwa\Documents\ChatGPT\inferno-tnt-app\evergreen-page
npm run check
npm run dev
```

For a server-free design review, open `preview.html` in a browser. `npm run build`
regenerates this copy with embedded local assets and hash-authorized scripts.
Checkout needs an internet connection and was tested through the HTTP preview
below. The standard `dist/` build keeps assets separate for efficient caching.

Open <http://127.0.0.1:5176/>. Stop with Ctrl+C. `npm run dev` builds once and
starts the loopback-only preview. After editing, rebuild, restart the preview,
and reload the browser. `npm run preview` serves an existing `dist/` build.

- Edit `src/index.html` for campaign copy and `src/styles.css` for presentation.
  `src/checkout-preview.js` controls the existing button and dialog;
  `src/mindbody-checkout.js` isolates the official embed. `src/checkout.css` only
  styles the active checkout dialog. `src/gift-animation.js`
  controls deferred playback, pause/play, and reduced-motion preferences.
- `npm run check` tests preview behavior and HTTP file/method restrictions, then
  builds with fingerprinted CSS/JavaScript, an 80 KiB core budget, and a separate
  160 KiB animation budget.
- Core assets total approximately 66.3 KiB. The optional animation adds 157.5 KiB,
  for 223.8 KiB combined (211.0 KiB with gzip for text). These are first-party asset sizes,
  not measured Core Web Vitals. Reduced-motion users do not automatically fetch
  the animation in the standard HTTP build. The offline copy embeds both variants
  so its local assets remain self-contained. Mindbody's deferred resources are
  additional checkout costs.
- Landing-page images are local. The logo has genuine transparency in its former white areas; see
  [the saved edit details and prompt](docs/LOGO-TRANSPARENCY.md).
- `dist/` is generated. `.local/` is ignored and holds private development-only
  reference/QA files or a portable tooling runtime, when used.

## Checkout and launch

BUY NOW opens the existing dialog and loads the owner-supplied official Mindbody
Pricing widget `c5861322c8` once. One centered loading state is replaced by the
widget when ready; reopening a loaded widget skips the loader. Customers select
the offer in Mindbody's native interface. Its current cart v2 opens full checkout
in a new tab, as required by its supported flow. The supplied widget cannot provide
end-to-end checkout inside our popup. No custom checkout iframe or private API is used.

The popup fits its available viewport, provides more width on phones, and scrolls
when content is taller than the screen. A sticky 44px close row remains reachable.
The official widget's minimum height leaves room for its product-details panel;
its native resizing and separate authentication/cart flow are preserved.

The owner confirmed a prepaid gift card with $100 value and $50 purchase price.
The widget displays the $50 price but retains session-based descriptions supplied
by Mindbody. Those descriptions remain visible. Signed-in account inspection on
December 10, 2026 found that payments through Branded Web are already enabled.
The separate genuine $100 gift card (ID 400) currently costs $100, and its generated
preview also opens a new tab. Its reference code is saved but inactive. Prepare a
separate $100-value/$50-price prepaid card and obtain a supported embedded flow
from Mindbody before claiming this integration meets the campaign. No payment
transaction or card issuance was verified in this work.
See [Mindbody configuration, tested flow and remaining checks](docs/MINDBODY-CHECKOUT.md).
A redirect, opened widget or button click is never purchase proof.

The layout is unchanged at ordinary sizes. Additional wrapping protects enlarged
text and longer copy; forced-colors mode retains visible button boundaries.
Animation starts only after page load and only if reduced motion is not requested.
The image has a 44px play/pause icon button with an accessible label and tooltip. Reduced-motion users and browsers
without JavaScript get the still poster; users can explicitly opt into playback.
A change to reduced motion stops playback. The native dialog provides keyboard dismissal and
background inertness, and the script restores focus to its trigger.

The build includes an enforced HTML CSP. `dist/_headers` supplies additional HTTP
policies and cache directives to hosts supporting that convention; each target
host must be checked rather than assuming it reads this file. The local preview
applies these policies itself. The policy allows the verified Mindbody loader,
canonical script, vendor-requested Google tag bootstrap and Mindbody frames.
Inline CSS is allowed for the vendor's injected styles; inline JavaScript and
unsafe-eval remain blocked. Keep `noindex,nofollow` until launch is approved.

## Ownership and source control

The owner authorized committing this project and pushing `main` to
[InfernoTeamLV/Inferno_Christmas_Sale_Landing_Page](https://github.com/InfernoTeamLV/Inferno_Christmas_Sale_Landing_Page).
This authorizes source control only; website deployment still requires an explicit
request. An empty owner-private review Site was registered during setup but remains
unpublished; this checkout has no hosting manifest or deployment binding.

This project has its own Git repository, separate from TNT. Keep existing apps
and customer domains unchanged. An eventual launch
needs explicit authorization, selected hosting, a deployment owner, and a rollback
plan for that separate destination. Local source changes alone cannot change any
live site.

See `VERIFICATION.md` for the checks performed and remaining launch limitations.
