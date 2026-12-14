import type { Metadata } from "next";
import { CookieSettingsButton } from "../legal-footer";
export const metadata: Metadata = { title: "Çerez Politikası | Dolubilişim", robots: { index: false, follow: false } };
export default function LegalPage() {
  return <main id="main-content" className="dolu-legal">
    <a href="/">← Ana sayfaya dön</a>
    <h1>Çerez Politikası</h1>
    <p className="dolu-legal-draft"><strong>YEREL ÖNİZLEME — TASLAK.</strong> Bilgiler doğrulanmadan yayımlanmaz.</p>
    <p>Çerezler ve tarayıcı depolaması, tercihleri saklamak ve izin verildiğinde site kullanımını ölçmek için kullanılabilir. Analitik ölçüm zorunlu değildir; reddetmek destek formunu veya web sitesini kullanmanızı engellemez.</p>
<h2>Tarayıcıda tutulan bilgiler</h2><div className="dolu-legal-table"><table><thead><tr><th>Ad</th><th>Amaç ve sağlayıcı</th><th>Süre</th></tr></thead><tbody><tr><td><code>dolu-analytics-consent-v1</code></td><td>Dolubilişim; yerel depolama, kabul veya ret tercihi</td><td>Tercih değiştirilene veya tarayıcı verisi temizlenene kadar</td></tr><tr><td><code>_ga</code></td><td>Google Analytics; ziyaretçileri ayırt eden analitik çerez (site alan adında)</td><td>Varsayılan 2 yıl; etkinleştirme öncesi doğrulanacak</td></tr><tr><td><code>_ga_*</code></td><td>Google Analytics; oturum durumunu saklayan analitik çerez (site alan adında)</td><td>Varsayılan 2 yıl; etkinleştirme öncesi doğrulanacak</td></tr></tbody></table></div>
<h2>Analitik ölçüm</h2><p>Analitik etkinleştirildiğinde ve izin verdiğinizde ziyaret, sayfa görüntüleme, kaydırma, bağlantı tıklama, paket seçimi ve başarılı talep gönderimi gibi olaylar ölçülebilir. Analitik etiketinden doğan üçüncü taraf veri işleme ve yurt dışı aktarımı koşulları doğrulanmadan etkinleştirilmeyecektir. Reklam kişiselleştirmesi bu entegrasyonda kapalıdır.</p>
<h2>Tercihinizi değiştirin</h2><p>Çerez tercihleri panelinden kabul veya ret seçiminizi değiştirebilir ve analitik iznini geri alabilirsiniz. Tarayıcı ayarlarından da çerez ve yerel depolama verilerini silebilirsiniz. İznin geri alınması önceki işlemlerin hukuki durumunu geriye dönük değiştirmez.</p><CookieSettingsButton />
<p>Google çerezleri hakkında <a href="https://developers.google.com/analytics/devguides/collection/ga4/tag-options?hl=tr" target="_blank" rel="noreferrer">Google dokümantasyonunu</a> inceleyebilirsiniz.</p>
  </main>;
}