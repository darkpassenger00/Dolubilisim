import type { Metadata } from "next";
export const metadata: Metadata = { title: "Gizlilik Politikası | Dolubilişim", robots: { index: false, follow: false } };
export default function LegalPage() {
  return <main id="main-content" className="dolu-legal">
    <a href="/">← Ana sayfaya dön</a>
    <h1>Gizlilik Politikası</h1>
    <p>Güncelleme: 15 Aralık 2026</p>
    <p>Dolubilişim internet sitesinin veri sorumlusu Sinan Topal'dır.</p>
    <h2>Hangi bilgiler işlenir?</h2><p>Destek ve teklif formunda ad soyad, e-posta, iletişim tercihine göre telefon, müşteri türü, hizmet, öncelik, iletişim tercihi ve talep açıklaması alınır. Web erişim kayıtları IP adresi, erişim tarihi ve saati, URL, tarayıcı bilgisi ve HTTP durum kodunu içerebilir. Kötüye kullanımı sınırlandırmak için IP adresinin özet değeri ve istek zamanı tutulur.</p>
    <h2>Bilgiler ne için kullanılır?</h2><p>Talebi değerlendirmek, iletişim kurmak, teklif hazırlamak, hizmeti planlamak ve site güvenliğini sağlamak için kullanılır. Formda parola veya doğrulama kodu gibi hassas bilgileri paylaşmayın. Google Analytics şu anda kapalıdır.</p>
    <h2>Barındırma ve e-posta iletimi</h2><p>Web sitesi dosyaları, posta kutuları ve sunucu erişim kayıtları Gnet İnternet Telekomünikasyon A.Ş. tarafından İstanbul'daki altyapıda tutulur. E-posta iletiminde Türkiye dışındaki MailChannels ve Sendmetric gibi servisler kullanılabilir. Sağlayıcının bildirimine göre bu servislerde veriler transit işlenir ve kalıcı olarak saklanmaz; servisler zamanla değişebilir. Yurt dışı aktarım güvencelerine ilişkin değerlendirme ayrıca yapılmalıdır.</p>
    <h2>Saklama</h2><p>Web erişim kayıtları sağlayıcının bildirimine göre yaklaşık 30 gün saklanır. Talep ve posta kayıtlarının yönetiminde işleme amacı ve uygulanabilir yasal saklama yükümlülükleri dikkate alınır. Site yedeklerine yalnızca yetkili kişiler erişmelidir.</p>
    <h2>İletişim</h2><p>Gizlilik soruları için <a href="mailto:info@dolubilisim.com">info@dolubilisim.com</a> adresine yazabilirsiniz. Kişisel verilerle ilgili haklar için <a href="/kvkk/">KVKK Aydınlatma Metni</a> bölümüne bakabilirsiniz.</p>
  </main>;
}
