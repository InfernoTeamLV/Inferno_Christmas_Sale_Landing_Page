# Transparent logo edit

Mode: built-in image_gen edit with `transparent_background: true`.

Final website asset: `src/assets/inferno-logo-transparent.a3c0e5ae4e.webp`.
The generated image was resized to 256 × 256 and encoded as lossless WebP,
preserving its generated alpha channel. The website displays it at 96px on
tablet/desktop and 80px on phones. The original is preserved locally at
`.local/original-logo.webp`.

## Final prompt

> Use case: background-extraction. Edit target: the supplied existing circular black-and-white Inferno Hot Pilates logo. This is a precise transparency-only edit of an established brand asset, not a redesign. Convert ALL white and near-white areas into genuine alpha transparency, including the outside canvas, the inner white annulus behind INFERNO HOT PILATES, the white lettering and hearts/stars in the outer black ring, the small white center star, and the white central lightning/flame symbol. Preserve every black line, black letter, black circular ring, stroke, shape, exact word, alignment and proportion from the original. Keep the exact original composition and crisp antialiased edges. Do not redraw, alter, replace, add or invent typography or shapes. Do not paint any background, cream color, white fill, checkerboard or shadow. The output should contain only the original black artwork with transparent negative spaces wherever the original had white. Keep square framing, centered circular bounds, and the original crop. Asset intended for a webpage on a cream background. Output actual transparent pixels.

The alpha channel and lack of visible white pixels were inspected, followed by a
visual check against the page's cream background. Website checks and responsive
measurements passed at 320px, 768px, and 1440px.
