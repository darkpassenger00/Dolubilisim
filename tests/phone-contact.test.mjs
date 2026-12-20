import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("phone link uses confirmed Turkish international number and accessible label", async () => {
  const source = await read("app/phone-contact.tsx");
  assert.match(source, /tel:\+905315289505/);
  assert.match(source, /0531 528 95 05/);
  assert.match(source, /aria-label=\{.*phoneNumber/);
  assert.match(source, /href=\{telephoneHref\}/);
  assert.match(source, /data-phone-click=\{placement\}/);
  assert.match(source, /<PhoneLink placement="mobile"/);
  assert.match(source, /href="\/#iletisim"/);
});
test("desktop phone link is rendered on all content routes and mobile bar globally", async () => {
  for (const path of ["app/page.tsx", "app/hizmetler/[slug]/page.tsx", "app/rehber/[slug]/page.tsx", "app/not-found.tsx"]) {
    const source = await read(path);
    assert.match(source, /<PhoneLink placement="header"\s*\/>/);
    assert.match(source, /className="header-cta"/);
  }
  const layout = await read("app/layout.tsx");
  assert.match(layout, /<MobileContactBar\s*\/>/);
  const css = await read("app/globals.css");
  assert.match(css, /\.mobile-contact-bar\{display:none\}/);
  assert.match(css, /\.mobile-contact-bar\{position:fixed/);
  assert.match(css, /\.phone-contact-link:focus-visible/);
  assert.match(css, /safe-area-inset-bottom/);
});
test("phone_click respects existing analytics consent and does not include phone number", async () => {
  const source = await read("app/analytics-consent.tsx");
  assert.match(source, /track\("phone_click", \{ placement \}\)/);
  assert.match(source, /if \(!ANALYTICS_ENABLED \|\| typeof window === "undefined" \|\| choice\(\) !== "accepted"\) return/);
  assert.match(source, /const ANALYTICS_ENABLED: boolean = false/);
});
