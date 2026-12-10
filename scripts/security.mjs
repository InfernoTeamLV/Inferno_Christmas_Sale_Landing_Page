// The official embed redirects to the canonical script and injects its own styles.
// Do not add unsafe-eval: the vendor's optional capability probe has a fallback.
export function createContentSecurityPolicy(inlineScriptHashes = []) {
  const scripts = inlineScriptHashes.length ? inlineScriptHashes : ["'self'"];
  return [
    "default-src 'none'",
    `script-src ${scripts.join(" ")} https://brandedweb.mindbodyonline.com/embed/widget.js https://go.mindbodyonline.com/embed/widget.js https://www.googletagmanager.com/gtag/js`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://go.mindbodyonline.com https://widgets.mindbodyonline.com",
    "frame-src https://go.mindbodyonline.com/book/",
    "connect-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "object-src 'none'"
  ].join("; ");
}
export const contentSecurityPolicy = createContentSecurityPolicy();

export const securityHeaders = {
  "Content-Security-Policy": `${contentSecurityPolicy}; frame-ancestors 'none'`,
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Permissions-Policy":
    'camera=(), microphone=(), geolocation=(), payment=(self "https://go.mindbodyonline.com")'
};
