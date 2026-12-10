// Portable, offline review copy. The CDN-ready dist/ keeps separate cacheable assets.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createContentSecurityPolicy } from "./security.mjs";

const root = new URL("../", import.meta.url);
let html = await readFile(new URL("src/index.html", root), "utf8");
const hash = (text) => createHash("sha256").update(text).digest("base64");
for (const match of html.matchAll(
  /<link rel="stylesheet" href="(\.\/[^\"]+)"\s*\/?>/g
)) {
  const css = await readFile(new URL(`src/${match[1]}`, root), "utf8");
  html = html.replace(match[0], `<style>${css}</style>`);
}
const scriptHashes = [];
for (const match of html.matchAll(/<script src="(\.\/[^\"]+)" defer><\/script>/g)) {
  const js = await readFile(new URL(`src/${match[1]}`, root), "utf8");
  scriptHashes.push(`'sha256-${hash(js)}'`);
  html = html.replace(match[0], `<script>${js}</script>`);
}
const policy = createContentSecurityPolicy(scriptHashes);
html = html.replace(/<link\s+rel="icon"[^>]*>/, '<link rel="icon" href="data:,">');
for (const filename of new Set(html.match(/\.\/assets\/[a-z0-9.-]+\.(?:webp|gif)/g))) {
  const bytes = await readFile(new URL(`src/${filename}`, root));
  const type = filename.endsWith(".gif") ? "image/gif" : "image/webp";
  html = html.replaceAll(filename, `data:${type};base64,${bytes.toString("base64")}`);
}
html = html.replace(
  '<meta name="viewport"',
  `<meta http-equiv="Content-Security-Policy" content="${policy}">\n    <meta name="viewport"`
);
await writeFile(new URL("preview.html", root), html);
console.log(`Offline preview: ${fileURLToPath(new URL("preview.html", root))}`);
