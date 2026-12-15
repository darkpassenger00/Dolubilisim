import assert from "node:assert/strict";
import { assertSecurityHeaders, expectedSecurityHeaders } from "../lib/security-headers.mjs";

const url = "https://dolubilisim.com/";
const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: "error" });
assert.equal(response.status, 200, "Expected HTTP 200");
assertSecurityHeaders(response.headers);
for (const name of Object.keys(expectedSecurityHeaders)) console.log(name + ": " + response.headers.get(name));
console.log("Live IIS security headers: PASS");
await response.body?.cancel();
