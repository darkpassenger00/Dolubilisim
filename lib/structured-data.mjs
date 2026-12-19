import { serviceAreas } from "./regional-seo.mjs";

const siteUrl = "https://dolubilisim.com";

export const homepageStructuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Dolu Bilişim",
    url: siteUrl,
    areaServed: serviceAreas,
    description:
      "Bireysel teknoloji desteği ve işletmeler için web, bulut ve güvenlik danışmanlığı.",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Dolu Bilişim",
    url: siteUrl,
    inLanguage: "tr-TR",
    publisher: { "@id": `${siteUrl}/#organization` },
  },
];

export function serviceStructuredData(service, regional) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/hizmetler/${service.id}/#service`,
    name: regional.label,
    description: service.detail,
    url: `${siteUrl}/hizmetler/${service.id}/`,
    provider: { "@id": `${siteUrl}/#organization`, "@type": "Organization", name: "Dolu Bilişim", url: siteUrl },
    areaServed: serviceAreas,
    serviceType: regional.label,
  };
}

export function articleStructuredData({ title, description, publishedAt, updatedAt, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: updatedAt,
    inLanguage: "tr-TR",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function breadcrumbStructuredData(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url,
    })),
  };
}

export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
