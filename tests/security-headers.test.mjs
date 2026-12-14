import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { assertSecurityHeaders, expectedSecurityHeaders } from "../lib/security-headers.mjs";

const config = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");

test("static export delegates headers to IIS and the live header verifier rejects missing or incorrect values", () => {
  assert.match(config, /output\s*:\s*["']export["']/);
  const valid = new Headers(expectedSecurityHeaders);
  assert.doesNotThrow(() => assertSecurityHeaders(valid));
  for (const name of Object.keys(expectedSecurityHeaders)) {
    const missing = new Headers(valid);
    missing.delete(name);
    assert.throws(() => assertSecurityHeaders(missing));
    const invalid = new Headers(valid);
    invalid.set(name, "incorrect");
    assert.throws(() => assertSecurityHeaders(invalid));
  }
});
