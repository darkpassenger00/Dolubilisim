import { PhoneLink } from "../../phone-contact";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRelatedServices, services } from "../../../lib/site-content.mjs";
import { breadcrumbStructuredData, serviceStructuredData, serializeJsonLd } from "../../../lib/structured-data.mjs";
import { getRegionalService, regionalCoverage } from "../../../lib/regional-seo.mjs";
import { getServiceDecisionContent } from "../../../lib/service-decision-content.mjs";
import { seoGuides } from "../../../lib/seo-guides.mjs";
import SupportLinks from "../../support-links";

const siteUrl = "https://dolubilisim.com";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

function findService(slug: string) {
  return services.find((service) => service.id === slug);
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return { title: "Hizmet bulunamadı | Dolu Bilişim" };

  const regional = getRegionalService(service.id);
  const title = regional?.title ?? `${service.title} | Dolu Bilişim`;
  const description = regional?.description ?? service.detail;
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/hizmetler/${service.id}/` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/hizmetler/${service.id}/`,
      siteName: "Dolu Bilişim",
      locale: "tr_TR",
      type: "article",
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  const relatedServices = getRelatedServices(service.id);
  const regional = getRegionalService(service.id);
  const decision = getServiceDecisionContent(service.id);
  const decisionGuides = decision?.guideSlugs.map((slug) => seoGuides.find((guide) => guide.slug === slug)).filter((guide): guide is NonNullable<typeof guide> => guide !== undefined) ?? [];
  const breadcrumbData = breadcrumbStructuredData([
    { name: "Ana sayfa", url: siteUrl },
    { name: "Hizmetler", url: `${siteUrl}/#hizmetler` },
    { name: service.title, url: `${siteUrl}/hizmetler/${service.id}/` },
  ]);

  return (
    <main id="main-content" className="service-detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }} />
      {regional && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceStructuredData(service, regional)) }} />}
      <header className="site-header">
        <a className="brand" href="/" aria-label="Dolu Bilişim ana sayfa">
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>DOLU<span className="brand-light">BİLİŞİM</span></span>
        </a>
        <div className="header-contact-actions">
          <PhoneLink placement="header" />
          <a className="header-cta" href={`/?hizmet=${service.id}#iletisim`}>Destek talebi aç <span className="arrow" aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section className="service-detail-hero">
        <nav aria-label="Gezinme yolu" className="breadcrumbs">
          <ol>
            <li><a href="/">Ana sayfa</a></li>
            <li><a href="/#hizmetler">Hizmetler</a></li>
            <li><span aria-current="page">{service.title}</span></li>
          </ol>
        </nav>
        <p className="service-detail-kicker">{service.audience === "individual" ? "BİREYSEL DESTEK" : service.audience === "business" ? "KURUMSAL DESTEK" : "BİREYSEL VE KURUMSAL"}</p>
        <h1>{service.title}</h1>
        <p className="service-detail-lede">{service.detail}</p>
        <div className="service-detail-actions">
          <a className="button button-primary" href={`/?hizmet=${service.id}#iletisim`}>İhtiyacımı anlat <span className="arrow" aria-hidden="true">→</span></a>
          <a className="text-link" href="/">Tüm çözümlere dön <span className="arrow" aria-hidden="true">↗</span></a>
        </div>
      </section>

      {service.safetyNotice && (
        <aside className="service-safety-note" aria-label="Gizlilik ve güvenlik ilkesi">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>Gizlilik ve güvenlik ilkesi</strong>
            <p>{service.safetyNotice}</p>
          </div>
        </aside>
      )}

      <section className="service-detail-content">
        <div>
          <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> NASIL İLERLİYORUZ</div>
          <h2>İhtiyacınıza göre<br /><span>birlikte planlayalım.</span></h2>
          <p>Önce mevcut durumu ve beklentinizi konuşuruz. Ardından kapsamı, uygulanacak adımları ve ihtiyaç duyulacak erişimleri netleştiririz. Kurulum veya danışmanlık boyunca anlaşılır bilgi verir, tamamlanan adımları sizinle paylaşırız.</p>
        </div>
        <aside className="service-detail-note">
          <span className="service-detail-number">7/24</span>
          <strong>İhtiyaç duyduğunuzda ulaşılabilir destek</strong>
          <p>İlk dönüş hedefimiz en geç 30 dakikadır. Size uygun çözüm için talep formundan bize yazın.</p>
          <a href={`/?hizmet=${service.id}#iletisim`}>Talep formuna git <span aria-hidden="true">↗</span></a>
        </aside>
      </section>
      <section className="service-playbook" aria-label={`${service.title} hizmet kapsamı ve kurulum adımları`}>
        <div className="service-playbook-grid">
          <section className="service-playbook-card" aria-labelledby="service-scope-title">
            <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> HİZMET KAPSAMI</div>
            <h2 id="service-scope-title">Birlikte ele alacağımız <span>konular.</span></h2>
            <ul>{service.scope.map((item, index) => <li key={item}><span className="playbook-index">0{index + 1}</span><span>{item}</span></li>)}</ul>
          </section>
          <section className="service-playbook-card setup-card" aria-labelledby="service-setup-title">
            <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> NASIL İLERLİYOR</div>
            <h2 id="service-setup-title">Kurulumun <span>adımları.</span></h2>
            <ol>{service.setupSteps.map((item, index) => <li key={item}><span className="playbook-index">0{index + 1}</span><span>{item}</span></li>)}</ol>
          </section>
        </div>
      </section>
      {service.id === "web-design" && (
        <section className="service-playbook" aria-labelledby="web-design-buying-title">
          <div className="service-playbook-grid">
            <section className="service-playbook-card">
              <h2 id="web-design-buying-title">Web sitesi yaptırmadan önce <span>bilmeniz gerekenler.</span></h2>
              <h3>Web sitesi fiyatları neye göre değişir?</h3>
              <p>Sayfa sayısı, içerik hazırlığı, ürün kataloğu, özel form ve entegrasyon ihtiyaçları maliyeti belirler. Dolu Bilişim web tasarım paketleri 4.999 TL’den başlar; alan adı, hosting ve ücretli lisanslar dahil değildir.</p>
              <h3>Hangi paket bana uygun?</h3>
              <p>Tek sayfalık bir tanıtım sitesi veya kişisel portföy için başlangıç paketi, birden çok hizmeti anlatan işletmeler için orta paket değerlendirilebilir. Blog ve kapsamlı içerik yapısı gereken projelerde profesyonel paket uygun olabilir. E-ticaret ve özel yazılım ihtiyaçları ayrıca değerlendirilir.</p>
              <a className="text-link" href="/#paketler">Web tasarım paketlerini ve kapsamlarını karşılaştırın <span aria-hidden="true">→</span></a>
            </section>
            <section className="service-playbook-card">
              <h2>Gebze, Çayırova ve <span>çevresine uzaktan hizmet.</span></h2>
              <p>{regionalCoverage} Proje kapsamını çevrim içi görüşerek belirleyebiliriz.</p>
              <h3>Yayına alınmadan önce neler kontrol edilir?</h3>
              <p>Mobil görünüm, iletişim bağlantıları, sayfa başlıkları, temel erişilebilirlik ve tarama ayarları incelenir. Search Console ve site haritası kurulumu seçilen paketin kapsamına göre yapılır. Google sıralaması garanti edilmez.</p>
              <a className="text-link" href="/?hizmet=web-design#iletisim">Web sitesi ihtiyacınızı anlatın <span aria-hidden="true">→</span></a>
            </section>
          </div>
        </section>
      )}
      {regional && "body" in regional && (
        <section className="service-playbook" aria-labelledby="regional-support-title">
          <div className="service-playbook-card regional-service-detail">
            <h2 id="regional-support-title">{regional.heading}</h2>
            <p>{regionalCoverage}</p>
            <p>{regional.body}</p>
            <a className="text-link" href={`/?hizmet=${service.id}#iletisim`}>İhtiyacınızı anlatın <span aria-hidden="true">→</span></a>
          </div>
        </section>
      )}
      {decision && (
        <section className="faq-section section-shell" aria-labelledby="service-questions-title">
          <div className="section-heading"><h2 id="service-questions-title">Sık sorulan <span>sorular.</span></h2></div>
          <div className="faq-list">
            {decision.questions.map(({ question, answer }) => (
              <details className="faq-item" key={question}>
                <summary><span>{question}</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      {decisionGuides.length > 0 && (
        <section className="related-services" aria-labelledby="decision-guides-title">
          <div className="related-services-inner">
            <h2 id="decision-guides-title">Karar vermeden önce <span>okuyun.</span></h2>
            <div className="related-service-grid">
              {decisionGuides.map((guide) => (
                <a className="related-service-card" key={guide.slug} href={`/rehber/${guide.slug}/`}>
                  <span>{guide.title}</span><small>{guide.description}</small>
                  <span className="related-service-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
      {relatedServices.length > 0 && (
        <section className="related-services" aria-labelledby="related-services-title">
          <div className="related-services-inner">
            <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> BİRLİKTE DÜŞÜNÜN</div>
            <h2 id="related-services-title">İlgili <span>çözümler.</span></h2>
            <div className="related-service-grid">
              {relatedServices.map((relatedService) => (
                <a className="related-service-card" href={`/hizmetler/${relatedService.id}/`} key={relatedService.id}>
                  <span>{relatedService.title}</span>
                  <small>{relatedService.detail}</small>
                  <span className="related-service-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
      <SupportLinks />

      <footer className="site-footer"><a className="brand footer-brand" href="/"><span className="brand-mark" aria-hidden="true">✳</span><span>DOLU<span className="brand-light">BİLİŞİM</span></span></a><span>Teknoloji, güven ve dijital büyüme.</span><a href="/#hizmetler">Diğer hizmetler</a></footer>
    </main>
  );
}
