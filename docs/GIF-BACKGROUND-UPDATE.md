# GIF background replacement — December 10, 2026

The supplied image is the new background for the existing sparkle sequence. The
animation remains a real GIF with the original 414 × 414 canvas, nine source frames,
160ms per frame and infinite looping. No frames were inserted, reordered or retimed.
The original per-frame sparkle light changes were composited in their existing
positions; the stars were not regenerated.

The supplied artwork is used directly outside the sparkle patches. The built-in
image_gen editor supplied a clean background plate for the small baked-in light
spots, so their existing glows do not leave dark marks when fading. Only those
paper patches from that intermediate plate were used. The rest of the provided
photo is retained before GIF palette conversion.

## Saved files

- Website GIF: `src/assets/inferno-gift-animated.c9b3ff604d.gif` (161,278 bytes).
- Downloadable GIF: `output/imagegen/inferno-gift-red-bow.gif` (same bytes).
- Matching still fallback: `src/assets/inferno-gift-poster.0727818d8e.webp` (15,062 bytes).
- Supplied image, previous GIF, source frames and intermediates are preserved in
  the ignored `.local/background-replacement/` directory.

The GIF uses one shared 255-color palette and compressed delta frames. Omitting
duplicate per-frame color tables keeps the original 160 KiB animation budget.
Every encoded frame was decoded and checked against its intended indexed frame.
GIF palette conversion is required by the format; it is not a byte-exact PNG copy.

The page's copy, layout, styles, logo, checkout and playback JavaScript are unchanged.
The only HTML changes are the image references and GIF media type. Local serving
and offline export now support `image/gif`. The matching still fallback preserves
pause and reduced-motion behavior.

## Verification

All 16 Node 24 checks passed, including GIF serving with the correct content type,
byte-preserving delivery, existing security headers and playback behavior. Browser
QA confirmed the actual GIF loaded, pause/replay worked by keyboard and the 320px
phone layout had no horizontal overflow. Build: 63.0 KiB core plus 157.5 KiB deferred
GIF, 220.5 KiB total and 210.1 KiB with gzip for text. No publication or deployment.

## Final intermediate image_gen prompt

> Use case: precise-object-edit, technical background plate for compositing an EXISTING sparkle animation. Edit target: the supplied red-ribbon Inferno gift image. Remove ONLY the small glowing golden sparkle/light dots on the green wrapping/background, including their tiny halos, and fill those tiny spots with the immediately surrounding same dark forest-green paper/fabric texture. Do NOT generate any replacement stars or animation. This is an intermediate clean background plate; the user's original animated sparkle pixels will be restored separately, with their exact original timing. Keep every other pixel/region as unchanged as possible: the red bow and all red ribbons, exact folds/weave/highlights, pine sprig, tag with exact From Inferno lettering and holly, thin tag twine, wood corner, shadows, crop, original square composition and lighting. No redesign, no new objects, no color changes. The original attached image will be used everywhere outside the tiny sparkle patches.
