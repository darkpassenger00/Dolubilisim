import { PhoneLink } from "../../phone-contact";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seoGuides } from "../../../lib/seo-guides.mjs";
import { guideSectionId } from "../../../lib/guide-sections.mjs";
import { articleStructuredData, breadcrumbStructuredData, serializeJsonLd } from "../../../lib/structured-data.mjs";
import SupportLinks from "../../support-links";

const siteUrl = "https://dolubilisim.com";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

function findGuide(slug: string) {
  return seoGuides.find((guide) => guide.slug === slug);
}

function formatGuideDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function generateStaticParams() {
  return seoGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return { title: "Rehber bulunamadı | Dolu Bilişim" };

  return {
    title: `${guide.title} | Dolu Bilişim`,
    description: guide.description,
    alternates: { canonical: `${siteUrl}/rehber/${guide.slug}/` },
    openGraph: {
      title: `${guide.title} | Dolu Bilişim`,
      description: guide.description,
      url: `${siteUrl}/rehber/${guide.slug}/`,
      siteName: "Dolu Bilişim",
      locale: "tr_TR",
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();
  const relatedGuides = guide.relatedSlugs
    .map((relatedSlug) => findGuide(relatedSlug))
    .filter((relatedGuide): relatedGuide is NonNullable<typeof relatedGuide> => relatedGuide !== undefined);
  const breadcrumbData = breadcrumbStructuredData([
    { name: "Ana sayfa", url: siteUrl },
    { name: "Rehberler", url: `${siteUrl}/#rehberler` },
    { name: guide.title, url: `${siteUrl}/rehber/${guide.slug}/` },
  ]);
  const articleData = articleStructuredData({
    title: guide.title,
    description: guide.description,
    publishedAt: guide.publishedAt,
    updatedAt: guide.updatedAt,
    url: `${siteUrl}/rehber/${guide.slug}/`,
  });

  return (
    <main id="main-content" className="guide-detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleData) }} />
      <header className="site-header">
        <a className="brand" href="/" aria-label="Dolu Bilişim ana sayfa">
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>DOLU<span className="brand-light">BİLİŞİM</span></span>
        </a>
        <div className="header-contact-actions">
          <PhoneLink placement="header" />
          <a className="header-cta" href="/#iletisim">Talep oluştur <span className="arrow" aria-hidden="true">↗</span></a>
        </div>
      </header>

      <article id="rehber-baslangici" className="guide-article" tabIndex={-1}>
        <nav aria-label="Gezinme yolu" className="breadcrumbs">
          <ol>
            <li><a href="/">Ana sayfa</a></li>
            <li><a href="/#rehberler">Rehberler</a></li>
            <li><span aria-current="page">{guide.title}</span></li>
          </ol>
        </nav>
        <div className="guide-article-meta">
          <span>{guide.category}</span>
          <span>{guide.readingTime} dakikalık okuma</span>
          <div className="guide-date-meta">
            <span className="guide-date-label">Yayınlandı</span>
            <time dateTime={guide.publishedAt}>{formatGuideDate(guide.publishedAt)}</time>
            {guide.updatedAt !== guide.publishedAt && (
              <>
                <span className="guide-date-separator" aria-hidden="true">·</span>
                <span className="guide-date-label">Güncellendi</span>
                <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time>
              </>
            )}
          </div>
        </div>
        <h1>{guide.title}</h1>
        <p className="guide-article-lede">{guide.description}</p>
        {guide.sections.length >= 3 && (
          <nav className="guide-toc" aria-label="Bu rehberde">
            <strong>Bu rehberde</strong>
            <ol>
              {guide.sections.map((section) => (
                <li key={section.heading}><a href={`#${guideSectionId(section.heading)}`}>{section.heading}</a></li>
              ))}
            </ol>
          </nav>
        )}
        <div className="guide-article-body">
          {guide.sections.map((section) => (
            <section key={section.heading} id={guideSectionId(section.heading)}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
        {guide.sources.length > 0 && (
          <aside className="guide-sources" aria-labelledby="guide-sources-title">
            <h2 id="guide-sources-title">Resmî kaynaklar</h2>
            <ul>
              {guide.sources.map((source) => (
                <li key={source.url}><a href={source.url} aria-label={`${source.title} (yeni sekmede açılır)`} target="_blank" rel="noopener noreferrer">{source.title}<span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </aside>
        )}
        {relatedGuides.length > 0 && (
          <section className="related-guides" aria-labelledby="related-guides-title">
            <h2 id="related-guides-title">İlgili rehberler</h2>
            <div className="related-guide-grid">
              {relatedGuides.map((relatedGuide) => (
                <a className="related-guide-card" href={`/rehber/${relatedGuide.slug}/`} key={relatedGuide.slug}>
                  <span>{relatedGuide.category} · {relatedGuide.readingTime} dk</span>
                  <strong>{relatedGuide.title}</strong>
                  <span className="related-guide-card-link">Rehberi oku <span aria-hidden="true">↗</span></span>
                </a>
              ))}
            </div>
          </section>
        )}
        {guide.slug === "web-sitesi-yaptirma-fiyatlari" && <p><a className="button button-secondary" href="/#paketler">Web tasarım paketlerini karşılaştırın</a></p>}
        {guide.slug === "web-sitesi-yenileme-kontrol-listesi" && <p><a className="button button-secondary" href="/hizmetler/web-design/">Web sitesi tasarım hizmetimizi inceleyin</a></p>}
        {guide.slug === "uzaktan-bilgi-islem-destegi" && <p><a className="button button-secondary" href="/hizmetler/computer-support/">Uzaktan bilgisayar desteğini inceleyin</a></p>}
        {guide.slug === "kurumsal-e-posta-kurulumu" && <p><a className="button button-secondary" href="/hizmetler/email-setup/">E-posta kurulum hizmetimizi inceleyin</a></p>}
        <aside className="guide-article-cta">
          <strong>Yardım mı gerekiyor?</strong>
          <p>İhtiyacınızı formda anlatın; talebiniz doğrudan destek ekibimize iletilir.</p>
          <a href="/#iletisim">Destek talebi oluştur <span aria-hidden="true">↗</span></a>
        </aside>
        <nav aria-label="Rehber gezinme"><a className="button button-secondary" href="#rehber-baslangici">Rehberin başına dön <span aria-hidden="true">↑</span></a></nav>
      </article>
      <SupportLinks />

      <footer className="site-footer"><a className="brand footer-brand" href="/"><span className="brand-mark" aria-hidden="true">✳</span><span>DOLU<span className="brand-light">BİLİŞİM</span></span></a><span>Teknoloji, güven ve dijital büyüme.</span><a href="/#hizmetler">Hizmetler</a></footer>
    </main>
  );
}
