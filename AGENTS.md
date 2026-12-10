# Inferno Evergreen engineering guidance

This is the independent Christmas gift-card marketing page. Preserve the supplied
`Inferno-Evergreen-Edit.html` design, original artwork, and approved copy. Do not
modify the neighboring TNT, Planksgiving, Black Friday, Cyber Monday, or Fitmas
projects as part of work here.

The user authorized committing this project and pushing `main` to
`https://github.com/InfernoTeamLV/Inferno_Christmas_Sale_Landing_Page.git`.
Website deployment remains unauthorized. Do not recreate hosting configuration
or deploy unless the user explicitly requests it.

- Prefer static semantic HTML, CSS, and small native JavaScript modules. Keep
  dependencies at zero unless a real requirement justifies introducing one.
  Verify current official vendor documentation and runtime compatibility first.
- Target Node 24 LTS for tooling. Use the lockfile, avoid system runtime changes,
  and run `npm run check` after behavior changes. No installation is necessary.
- Performance, mobile/tablet layouts, accessibility, security, and CDN scalability
  are acceptance criteria. Preserve the 80 KiB uncompressed core-page budget.
  The user-requested gift animation has a separate 160 KiB budget and must load
  after the essential page, with a still image and reduced-motion support.
- Keep text and the offer in HTML. Use system fonts, local assets with dimensions,
  visible keyboard focus, semantic controls, readable contrast, and native modal
  behavior. Test 320px phones, tablets, desktop, keyboard, enlarged text, long
  content, and zoom/reflow. Keep any added motion respectful of reduced motion.
- Checkout uses the studio-provided official Mindbody Pricing widget. The owner
  confirmed a prepaid gift card with $100 value and $50 purchase price; actual
  charge and card issuance remain unverified. Preserve visible vendor product
  information and resolve discrepancies before launch. Keep vendor integration
  separate from campaign copy; defer optional
  scripts until needed. Do not collect card data or infer success from a click,
  redirect, or query parameter. Use trusted vendor verification if later needed.
- Do not invent eligibility, deadlines, testimonials, scarcity, or sale terms.
  Mindbody must enforce actual prices and eligibility.
- Keep secrets out of source, browser code, logs, and screenshots. Validate external
  URLs, retain narrow security policies, and allow only verified vendor origins.
- Review existing local changes before editing. Test checkout only with vendor
  test facilities or explicitly scoped live data. Confirm deployed security
  headers and actual purchase behavior before a customer-facing launch.
- Keep this project's source, Site ID, audience, deployment, and rollback separate.
  See README.md for ownership and verification limitations. Report material
  tradeoffs and remaining limitations plainly.
