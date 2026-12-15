import type { Metadata } from "next";
import { CookieSettingsButton } from "../legal-footer";
export const metadata: Metadata = { title: "Çerez Politikası | Dolubilişim", robots: { index: false, follow: false } };
export default function LegalPage() {
  return <main id="main-content" className="dolu-legal">
    <a href="/">← Ana sayfaya dön</a>
    <h1>Çerez Politikası</h1>
    <p>Güncelleme: 15 Aralık 2026</p>
    <h2>Mevcut kullanım</h2><p>Google Analytics ve reklam amaçlı çerezler site uygulamasında etkin değildir. Analitik ölçüm yapılmaz ve analitik izni istenmez. Sunucu erişim kayıtları çerezlerden ayrı teknik kayıtlardır.</p>
    <h2>Tarayıcı tercihleri</h2><p>Önceki test sürümlerinden kalmış <code>dolu-analytics-consent-v1</code> yerel depolama kaydını ve varsa eski analitik çerezlerini tarayıcı ayarlarından silebilirsiniz. Bu tercihler analitik etkinleştirilmeden kullanılmaz.</p>
    <h2>Gelecekte analitik ölçüm</h2><p>Analitik hizmeti ileride kullanılırsa çerezlerin amacı, sağlayıcısı, süresi ve veri aktarım koşulları hakkında bilgi verilecek ve gerekli izinler alınmadan analitik etiketleri yüklenmeyecektir.</p>
    <h2>Çerez tercihleri</h2><p>Mevcut analitik durumunu aşağıdaki düğmeden inceleyebilirsiniz.</p><CookieSettingsButton />
    <p>Sorularınız için <a href="mailto:info@dolubilisim.com">info@dolubilisim.com</a> adresine yazabilirsiniz.</p>
  </main>;
}
