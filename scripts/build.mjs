import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { contentSecurityPolicy, securityHeaders } from "./security.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "dist");
// Only this project's fixed build-output directory may be replaced.
if (dirname(output) !== root) throw new Error("Unsafe output directory");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(join(root, "src", "assets"), join(output, "assets"), { recursive: true });

let html = await readFile(join(root, "src", "index.html"), "utf8");
for (const name of [
  "styles.css",
  "checkout.css",
  "mindbody-checkout.js",
  "checkout-preview.js",
  "gift-animation.js"
]) {
  const bytes = await readFile(join(root, "src", name));
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 10);
  const fingerprint = name.replace(/\.(css|js)$/, `.${hash}.$1`);
  html = html.replaceAll(`./${name}`, `./${fingerprint}`);
  await writeFile(join(output, fingerprint), bytes);
}
html = html.replace(
  '  <meta name="viewport"',
  `  <meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">\n  <meta name="viewport"`
);
if (/<script\b(?![^>]*\bsrc=)/i.test(html) || /\bon\w+=/i.test(html)) {
  throw new Error("Inline script is not permitted");
}
await writeFile(join(output, "index.html"), html);
// Hosts that support the _headers convention can apply these HTTP policies.
await writeFile(
  join(output, "_headers"),
  [
    "/*",
    ...Object.entries(securityHeaders).map(([key, value]) => `  ${key}: ${value}`),
    "  Cache-Control: public, max-age=0, must-revalidate",
    "/assets/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/*.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/*.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    ""
  ].join("\n")
);

const files = await readdir(output, { recursive: true, withFileTypes: true });
let total = 0;
let transfer = 0;
let animation = 0;
for (const entry of files) {
  if (!entry.isFile() || entry.name === "_headers") continue;
  const data = await readFile(join(entry.parentPath, entry.name));
  total += data.length;
  if (entry.name.startsWith("inferno-gift-animated.")) animation += data.length;
  transfer += /\.(html|css|js)$/.test(entry.name) ? gzipSync(data).length : data.length;
}
// Keep essential content light; the user-requested animation has its own budget.
const core = total - animation;
if (core > 80 * 1024) throw new Error(`Core page exceeds the 80 KiB budget: ${core}`);
if (animation > 160 * 1024)
  throw new Error(`Animation exceeds the 160 KiB budget: ${animation}`);
console.log(
  `Built static page: ${(core / 1024).toFixed(1)} KiB core + ${(animation / 1024).toFixed(1)} KiB optional animation; ${(total / 1024).toFixed(1)} KiB total, ${(transfer / 1024).toFixed(1)} KiB with gzip for text.`
);
