import test from "node:test";
import assert from "node:assert/strict";
import { createEmailDraftHref } from "../lib/contact-draft.mjs";
import { readFile } from "node:fs/promises";

const requestForm = await readFile(new URL("../app/request-form.tsx", import.meta.url), "utf8");

const request = {
  audience: "Bireysel",
  service: "Bilgisayar desteği",
  urgency: "Acil",
  name: "Sinan Örnek",
  email: "sinan@example.com",
  phone: "0555 123 45 67",
  preferredContact: "WhatsApp",
  message: "Bilgisayarım açılmıyor.",
};

test("creates an email draft addressed to the configured contact email", () => {
  const draft = createEmailDraftHref("destek@example.com", request);
  assert.ok(draft.startsWith("mailto:destek@example.com?"));
  assert.match(decodeURIComponent(draft), /Dolu Bilişim destek talebi/);
  assert.match(decodeURIComponent(draft), /Bilgisayarım açılmıyor/);
  assert.match(decodeURIComponent(draft), /Tercih edilen iletişim: WhatsApp/);
});

test("keeps the recipient empty instead of inventing an address", () => {
  const draft = createEmailDraftHref("", request);
  assert.ok(draft.startsWith("mailto:?"));
});

test("encodes visitor-provided content into the body, not mail headers", () => {
  const draft = createEmailDraftHref("destek@example.com", { ...request, name: "Test\nBcc: bad@example.com" });
  assert.ok(draft.includes("%0A"));
  assert.equal(draft.includes("&Bcc="), false);
});

test("request form submits JSON and only confirms success after the PHP endpoint confirms it", () => {
  assert.match(requestForm, /fetch\("\/support\.php",\s*\{[\s\S]*?method:\s*"POST"[\s\S]*?"Content-Type":\s*"application\/json"[\s\S]*?body:\s*JSON\.stringify\(request\)/);
  assert.match(requestForm, /if \(!response\.ok \|\| result\?\.success !== true\)\s*\{[\s\S]*?return;\s*\}[\s\S]*?form\.reset\(\)/);
  assert.match(requestForm, /if \(submitting\.current\) return;/);
  assert.match(requestForm, /catch\s*\{[\s\S]*?Gönderim sonucu doğrulanamadı[\s\S]*?destek@dolubilisim\.com/);
  assert.match(requestForm, /finally\s*\{[\s\S]*?submitting\.current = false;[\s\S]*?setIsSubmitting\(false\)/);
  assert.match(requestForm, /role="status" aria-live="polite"/);
});
