import assert from "node:assert/strict";

export const expectedSecurityHeaders = Object.freeze({
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
});

export function assertSecurityHeaders(headers) {
  for (const [name, expected] of Object.entries(expectedSecurityHeaders)) {
    assert.equal(headers.get(name), expected, name);
  }
}
