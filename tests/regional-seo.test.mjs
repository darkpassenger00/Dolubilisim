import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { services } from "../lib/site-content.mjs";
import { regionalCoverage, regionalServices, serviceAreas, getRegionalService } from "../lib/regional-seo.mjs";
import { homepageStructuredData, serviceStructuredData } from "../lib/structured-data.mjs";

const home = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const route = await readFile(new URL("../app/hizmetler/[slug]/page.tsx", import.meta.url), "utf8");

test("regional service coverage is public, remote and customer-site by appointment, consistent with Organization data", () => {
  assert.deepEqual(serviceAreas.map(({ name }) => name), ["Gebze", "Çayırova", "Darıca", "Kocaeli", "Tuzla"]);
  for (const { name } of serviceAreas) assert.ok(regionalCoverage.includes(name));
  assert.match(regionalCoverage, /uzaktan destek/);
  assert.match(regionalCoverage, /önceden randevu alarak müşterinin belirlediği uygun adreste/);
  assert.match(regionalCoverage, /ofise gelmeniz gerekmez/);
  assert.deepEqual(homepageStructuredData[0].areaServed, serviceAreas);
  assert.equal("address" in homepageStructuredData[0], false);
  assert.match(home, /id="hizmet-bolgeleri"/);
  assert.match(home, /\{regionalCoverage\}/);
  assert.match(route, /\{regionalCoverage\}/);
});

test("regional search metadata links to four distinct existing canonical services", () => {
  assert.equal(regionalServices.length, 4);
  assert.equal(new Set(regionalServices.map(({ id }) => id)).size, 4);
  assert.equal(new Set(regionalServices.map(({ title }) => title)).size, 4);
  assert.ok(home.includes('href={`/hizmetler/${service.id}/`}'));
  assert.match(route, /regional\?\.title/);
  assert.match(route, /regional\?\.description/);
  for (const regional of regionalServices) {
    const service = services.find(({ id }) => id === regional.id);
    assert.ok(service, regional.id);
    assert.equal(getRegionalService(regional.id), regional);
    assert.match(regional.description, /Gebze/);
    assert.match(regional.description, /Tuzla/);
    const schema = serviceStructuredData(service, regional);
    assert.equal(schema["@type"], "Service");
    assert.equal(schema.url, `https://dolubilisim.com/hizmetler/${service.id}/`);
    assert.equal(schema.provider["@id"], homepageStructuredData[0]["@id"]);
    assert.deepEqual(schema.areaServed, serviceAreas);
    assert.equal("address" in schema, false);
  }
  assert.equal(getRegionalService("family-safety"), undefined);
  assert.match(route, /serviceStructuredData\(service, regional\)/);
});
