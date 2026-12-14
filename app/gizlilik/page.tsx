import type { Metadata } from "next";
export const metadata: Metadata = { title: "Gizlilik Politikası | Dolubilişim", robots: { index: false, follow: false } };
export default function LegalPage() {
  return <main id="main-content" className="dolu-legal">
    <a href="/">← Ana sayfaya dön</a>
    <h1>Gizlilik Politikası</h1>
    <p className="dolu-legal-draft"><strong>YEREL ÖNİZLEME — TASLAK.</strong> Bilgiler doğrulanmadan yayımlanmaz.</p>
    <p>Dolubilişim internet sitesinde ziyaret, destek ve teklif süreçlerinde kullanılan bilgiler hakkında bilgi veririz.</p>
<h2>Hangi bilgiler işlenir?</h2><p>Talep formunda ad soyad, e-posta, isteğe bağlı veya seçilen iletişim yöntemine göre gerekli telefon, müşteri türü, hizmet, öncelik, iletişim tercihi ve talep açıklaması alınır. Sunucu erişim ve güvenlik kayıtları IP adresi, zaman ve istek bilgilerini içerebilir. Kötüye kullanımı sınırlandırmak için IP adresinin özet değeri ve istek zamanı tutulur.</p>
<h2>Bilgiler ne için kullanılır?</h2><p>Talebi değerlendirmek, iletişim kurmak, teklif hazırlamak, hizmeti planlamak ve site güvenliğini sağlamak için kullanılır. Formdaki bilgileri parola veya doğrulama kodu gibi hassas bilgilerle birlikte göndermeyin. Analitik ölçüm, etkinleştirildiğinde ayrı tercihe bağlıdır; form içeriği analitik etkinliklerine eklenmez.</p>
<h2>Alıcılar ve saklama</h2><p>Talep, hosting ve e-posta altyapısı üzerinden destek posta kutusuna iletilir. Bilgilerin işlenmesi için kullanılan sağlayıcıların alıcı ve aktarım koşulları ile saklama süreleri yayımdan önce doğrulanacaktır.</p>
<h2>İletişim</h2><p>Gizlilik soruları için <a href="mailto:info@dolubilisim.com">info@dolubilisim.com</a> adresine yazabilirsiniz. Kişisel verilerle ilgili haklar için <a href="/kvkk/">KVKK Aydınlatma Metni</a> bölümüne bakabilirsiniz.</p>
  </main>;
}