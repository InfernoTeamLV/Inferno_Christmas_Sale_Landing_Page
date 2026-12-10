import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { createPreviewServer } from "../scripts/serve.mjs";

test("static server restricts files and methods, sends security headers, and supports HEAD", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "inferno-evergreen-"));
  await writeFile(join(directory, "index.html"), "<!doctype html><title>Test</title>");
  await writeFile(join(directory, ".env"), "TEST_ONLY=true");
  const gif = Buffer.from(
    "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
    "base64"
  );
  await writeFile(join(directory, "motion.gif"), gif);
  const server = createPreviewServer(directory);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  const page = await fetch(origin);
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-security-policy"), /default-src 'none'/);
  assert.equal(page.headers.get("x-content-type-options"), "nosniff");
  assert.equal(page.headers.get("cache-control"), "no-cache");
  assert.match(await page.text(), /<title>Test<\/title>/);
  const head = await fetch(origin, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  const animation = await fetch(origin + "/motion.gif");
  assert.equal(animation.status, 200);
  assert.equal(animation.headers.get("content-type"), "image/gif");
  assert.deepEqual(Buffer.from(await animation.arrayBuffer()), gif);
  for (const path of ["/.env", "/missing", "/%2e%2e/.env", "/_headers"]) {
    assert.equal((await fetch(origin + path)).status, 404, path);
  }
  assert.equal((await fetch(origin, { method: "POST" })).status, 405);
});
