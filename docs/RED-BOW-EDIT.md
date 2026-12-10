# Matching red bow and ribbon — December 10, 2026

Used the built-in image_gen edit tool with the original artwork as the geometry
target and the existing red bow as the color reference. All four wrapping ribbons,
the bow, its inner faces and previously missed pale edges now share the same red.
The same color transfer is applied to the original pixels across every frame,
preserving the folds and texture. Pixels outside the ribbon mask are identical
to the original decoded frames before compression. The tag, its thin attachment
twine, greenery, wood and sparkle positions are preserved. This supersedes the
earlier bow-only version that left the wrapping ribbons ivory.

## Saved files

- Website animation: `src/assets/inferno-gift-animated.fdc05df621.webp` (130,950 bytes).
- Matching still poster: `src/assets/inferno-gift-poster.f3d0be56eb.webp` (13,856 bytes).
- Edited GIF: `output/imagegen/inferno-gift-red-bow.gif` (325,700 bytes), outside the
  website's runtime asset directory.
- Generated reference, original images and intermediate frames are retained under
  the ignored `.local/all-red-ribbon/` directory. Earlier references remain in
  `.local/red-bow/`.

The animation retains nine 414 × 414 frames, 160ms per frame, and infinite looping.
The website continues to use animated WebP, deferred loading, its existing
play/pause button and reduced-motion poster. No dependency, layout, styling or
checkout behavior changed. The image description now includes the matching red ribbons.

## Final image_gen prompt

> Use case: precise-object-edit. Image 1 is the original gift artwork and the exact geometry/edit target. Image 2 is the current version and is ONLY the color reference: match its deep crimson-red bow exactly. Recolor ALL of the same wide satin ribbon to that same red: the bow knot, both loops, both tails, AND all four wrapping-ribbon runs around the forest-green present (upper-left toward the knot, upper-right behind the evergreen, lower-left toward the left edge, and the downward band behind and below the tag). These are one continuous strand and must share one red fabric color with natural original highlights and shadows. Fill every visible surface of the ribbon, including inner loop faces, narrow pale seams, edge slivers and the small missed ivory triangle near the right loop. Leave absolutely NO ivory or gold patches on the ribbon. Keep the exact existing ribbon outline, folds, weave and placement. Preserve the green paper/background, wood corner, every evergreen needle, original sparkle positions, tag paper, exact From Inferno calligraphy and holly decoration, and the thin twine attaching the tag. Do not recolor the tag or its thin twine. No other changes; no new objects, text, crop, resizing or restyling. Preserve the original square composition for alignment with the original animation frames.

## Verification

Frame count, timing, dimensions, looping and unchanged pixels outside the ribbon
mask were checked before encoding. Pixel probes verify the four wrapping runs,
bow coverage, preserved tag and twine. All 16 Node 24 tests and the build passed.
Browser checks confirmed the new animation, matching poster, keyboard pause/replay
and a 320px phone layout without horizontal overflow. The generated page remains
below its 80 KiB core and 160 KiB animation budgets. Nothing was published or deployed.
