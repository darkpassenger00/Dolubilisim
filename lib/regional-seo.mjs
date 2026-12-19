// Public service areas: remote support and arranged customer-site visits, not public branches.
export const serviceAreas = Object.freeze([
  { "@type": "AdministrativeArea", name: "Gebze" },
  { "@type": "AdministrativeArea", name: "Çayırova" },
  { "@type": "AdministrativeArea", name: "Darıca" },
  { "@type": "AdministrativeArea", name: "Kocaeli" },
  { "@type": "AdministrativeArea", name: "Tuzla" },
]);

export const regionalCoverage = "Gebze, Çayırova ve Darıca başta olmak üzere Kocaeli genelinde ve İstanbul’un Tuzla ilçesinde uzaktan destek sunuyoruz. İhtiyaç halinde önceden randevu alarak müşterinin belirlediği uygun adreste de destek sağlayabiliriz. Hizmet almak için bir ofise gelmeniz gerekmez.";

export const regionalServices = Object.freeze([
  {
    id: "web-design",
    label: "Web sitesi tasarımı ve SEO",
    summary: "İşletmenize uygun mobil uyumlu tanıtım sitesi, paket seçimi ve teknik SEO.",
    title: "Gebze ve Çayırova Web Sitesi Tasarımı | Dolu Bilişim",
    description: "Gebze, Çayırova, Darıca, Kocaeli ve Tuzla için web sitesi tasarımı. 4.999 TL’den başlayan paketler, mobil uyum ve temel SEO.",
  },
  {
    id: "computer-support",
    label: "Uzaktan bilgisayar desteği",
    summary: "Windows kurulumu ve ayarları, yavaşlama, yazıcı ve bağlantı sorunları.",
    title: "Gebze ve Çayırova Uzaktan Bilgisayar Desteği | Dolu Bilişim",
    description: "Gebze, Çayırova, Darıca, Kocaeli ve Tuzla için uzaktan bilgisayar desteği: kurulum, yavaşlama, yazıcı ve bağlantı sorunları.",
    heading: "Bilgisayar sorununuzu uzaktan değerlendirelim",
    body: "Bilgisayarınız yavaşladığında, yazıcınız çalışmadığında veya yeni cihaz kurulumu gerektiğinde önce cihazı ve belirtileri öğreniriz. İnternet üzerinden çözülebilecek sorunlar için onayınızla bağlantı kurmayı planlarız. Fiziksel donanım müdahalesi gereken durumlarda uzaktan desteğin sınırlarını önceden belirtiriz.",
  },
  {
    id: "email-setup",
    label: "Kurumsal e-posta kurulumu",
    summary: "Alan adınıza özel posta, Outlook ve mobil cihaz ayarları, taşıma planı.",
    title: "Gebze ve Çayırova Kurumsal E-posta Kurulumu | Dolu Bilişim",
    description: "Gebze, Çayırova, Darıca, Kocaeli ve Tuzla için kurumsal e-posta kurulumu, Outlook ve mobil cihaz ayarları, posta geçiş desteği.",
    heading: "İşletmenizin e-postasını doğru şekilde kurun",
    body: "Alan adınıza ait bir e-posta adresi kullanmak veya yeni sağlayıcıya geçmek istiyorsanız mevcut posta kutularını ve alan adı erişimini birlikte değerlendiririz. Outlook ve mobil cihaz kurulumları, posta teslim ayarları ve geçiş sırasında yedekleme ihtiyacını planlarız.",
  },
  {
    id: "microsoft-365",
    label: "Microsoft 365 danışmanlığı",
    summary: "Kullanıcı ve lisans planlama, SharePoint, OneDrive ve hesap güvenliği.",
    title: "Gebze ve Çayırova Microsoft 365 Desteği | Dolu Bilişim",
    description: "Gebze, Çayırova, Darıca, Kocaeli ve Tuzla işletmelerine Microsoft 365, SharePoint ve OneDrive kurulum ve kullanıcı desteği.",
    heading: "Ekibinizin Microsoft 365 ortamını planlayın",
    body: "KOBİ ve ofislerde çalışanların hesap, lisans ve dosya paylaşım ihtiyaçları farklı olabilir. Kullanıcı erişimini, OneDrive ve SharePoint paylaşım yapısını ve çok adımlı doğrulama seçeneklerini birlikte değerlendiririz. Kurulumdan önce kapsamı işletmenizin ihtiyaçlarına göre belirleriz.",
  },
]);

export function getRegionalService(id) {
  return regionalServices.find((service) => service.id === id);
}
