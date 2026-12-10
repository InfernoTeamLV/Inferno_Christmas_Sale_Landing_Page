import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import { securityHeaders } from "./security.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".gif": "image/gif"
};

export function createPreviewServer(directory = join(root, "dist"), reference = false) {
  const files = new Map();
  for (const entry of readdirSync(directory, {
    recursive: true,
    withFileTypes: true
  })) {
    if (!entry.isFile()) continue;
    const extension = /\.[^.]+$/.exec(entry.name)?.[0];
    if (!types[extension]) continue;
    const filename = join(entry.parentPath, entry.name);
    const pathname = "/" + filename.slice(directory.length + 1).replaceAll("\\", "/");
    const body = readFileSync(filename);
    files.set(pathname, {
      body,
      gzip: [".webp", ".gif"].includes(extension) ? null : gzipSync(body),
      type: types[extension]
    });
  }
  if (reference) {
    files.set("/reference.html", {
      body: readFileSync(join(root, ".local", "reference.html")),
      type: types[".html"]
    });
  }

  return createServer((request, response) => {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405, { ...securityHeaders, Allow: "GET, HEAD" }).end();
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    } catch {
      response.writeHead(400, securityHeaders).end();
      return;
    }
    const file = files.get(pathname === "/" ? "/index.html" : pathname);
    if (!file) {
      response.writeHead(404, securityHeaders).end("Not found");
      return;
    }
    const compressed =
      file.gzip && /\bgzip\b/.test(request.headers["accept-encoding"] ?? "");
    const body = compressed ? file.gzip : file.body;
    // The development-only original has embedded assets, styles, and script.
    const headers = pathname === "/reference.html" ? {} : securityHeaders;
    response.writeHead(200, {
      ...headers,
      "Content-Type": file.type,
      "Content-Length": body.length,
      "Cache-Control":
        pathname === "/" || pathname.endsWith(".html")
          ? "no-cache"
          : "public, max-age=31536000, immutable",
      Vary: "Accept-Encoding",
      ...(compressed ? { "Content-Encoding": "gzip" } : {})
    });
    response.end(request.method === "HEAD" ? undefined : body);
  });
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const port = Number(process.env.PORT ?? 5176);
  const server = createPreviewServer(undefined, process.argv.includes("--reference"));
  server.listen(port, "127.0.0.1", () =>
    console.log(`Local: http://127.0.0.1:${port}/`)
  );
  server.on("error", (error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => server.close());
}
