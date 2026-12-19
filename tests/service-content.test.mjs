import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { serviceDecisionContent, getServiceDecisionContent } from "../lib/service-decision-content.mjs";
import { seoGuides } from "../lib/seo-guides.mjs";
import { services } from "../lib/site-content.mjs";
import { filterSeoGuides } from "../lib/search-guides.mjs";
import { guideSectionId } from "../lib/guide-sections.mjs";
const serviceRoute = await readFile(new URL("../app/hizmetler/[slug]/page.tsx", import.meta.url), "utf8");
const guideRoute = await readFile(new URL("../app/rehber/[slug]/page.tsx", import.meta.url), "utf8");
test("service decision notes include three distinct questions and valid guide links per service", () => {
  assert.equal(serviceDecisionContent.length, 4);
  for (const item of serviceDecisionContent) {
    assert.ok(services.some(service => service.id === item.serviceId));
    assert.equal(getServiceDecisionContent(item.serviceId), item);
    assert.ok(item.questions.length >= 3);
    assert.equal(new Set(item.questions.map(q => q.question)).size, item.questions.length);
    assert.ok(item.guideSlugs.every(slug => seoGuides.some(guide => guide.slug === slug)));
  }
  assert.match(serviceRoute, /aria-labelledby="service-questions-title"/);
  assert.match(serviceRoute, /decision\.questions\.map/);
  assert.ok(serviceRoute.includes('href={`/rehber/${guide.slug}/`}'));
});
test("new useful guides are searchable, source-backed, linked and dated", () => {
  for (const slug of ["web-sitesi-yenileme-kontrol-listesi", "uzaktan-bilgi-islem-destegi"]) {
    const guide = seoGuides.find(guide => guide.slug === slug);
    assert.ok(guide);
    assert.ok(guide.sections.length >= 4);
    assert.equal(new Set(guide.sections.map(section => guideSectionId(section.heading))).size, guide.sections.length);
    assert.ok(guide.sources.length >= 1);
    assert.ok(guide.relatedSlugs.every(other => seoGuides.some(g => g.slug === other)));
    assert.ok(seoGuides.some(g => g.slug !== slug && g.relatedSlugs.includes(slug)));
    assert.match(guideRoute, new RegExp(slug));
  }
  assert.ok(filterSeoGuides(seoGuides,"web sitesi yenileme").some(g => g.slug === "web-sitesi-yenileme-kontrol-listesi"));
  assert.ok(filterSeoGuides(seoGuides,"uzaktan bilgi işlem desteği").some(g => g.slug === "uzaktan-bilgi-islem-destegi"));
});
