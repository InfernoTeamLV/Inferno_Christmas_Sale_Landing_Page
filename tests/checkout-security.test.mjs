import assert from "node:assert/strict";
import test from "node:test";
import { createContentSecurityPolicy, securityHeaders } from "../scripts/security.mjs";

test("checkout permits only the observed vendor loaders while retaining script protections", () => {
  const policy = createContentSecurityPolicy();
  const scripts = policy.split("; ").find((value) => value.startsWith("script-src "));
  assert.match(scripts, /https:\/\/brandedweb\.mindbodyonline\.com\/embed\/widget\.js/);
  assert.match(scripts, /https:\/\/go\.mindbodyonline\.com\/embed\/widget\.js/);
  assert.match(scripts, /https:\/\/www\.googletagmanager\.com\/gtag\/js/);
  assert.doesNotMatch(scripts, /unsafe-inline|unsafe-eval|\*/);
  assert.match(policy, /default-src 'none'/);
  assert.match(policy, /frame-src https:\/\/go\.mindbodyonline\.com\/book\//);
  assert.match(
    securityHeaders["Permissions-Policy"],
    /payment=\(self "https:\/\/go\.mindbodyonline\.com"\)/
  );
});

test("offline preview authorizes its exact script hashes and retains the vendor policy", () => {
  const policy = createContentSecurityPolicy(["'sha256-test-hash'"]);
  assert.match(policy, /script-src 'sha256-test-hash'/);
  assert.match(policy, /brandedweb\.mindbodyonline\.com\/embed\/widget\.js/);
  assert.doesNotMatch(policy, /unsafe-eval/);
});
