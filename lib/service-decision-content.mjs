export const serviceDecisionContent = Object.freeze([
  {
    serviceId: "web-design",
    questions: [
      { question: "Mevcut web sitemi yenilerken e-postalarım etkilenir mi?", answer: "Web sitesi ve posta aynı barındırmada olsa bile geçiş kapsamları ayrıdır. Alan adı, web yönlendirmesi, posta kayıtları ve mevcut posta kutularını kontrol ederek değişiklikleri planlarız. Posta hizmetini taşımak gerekiyorsa ayrı bir geçiş planı oluştururuz." },
      { question: "Teklifte hangi teslim kalemlerini netleştirmeliyim?", answer: "Sayfa sayısı, içerik sorumluluğu, iletişim formu, mobil uyum, teknik SEO ve yayın sonrası destek kapsamını yazılı olarak belirleyin. Alan adı, hosting, lisans ve özel entegrasyon ücretleri paket fiyatlarına dahil değildir." },
      { question: "Kurumsal e-posta kurulumu da yaptırabilir miyim?", answer: "Evet. Alan adınıza özel e-posta hesabı, mobil cihaz kurulumu ve mevcut posta hizmetinden geçiş ihtiyaçlarını web sitesi projesinden ayrı kapsamda değerlendirebiliriz." },
    ],
    guideSlugs: ["web-sitesi-yaptirma-fiyatlari", "web-sitesi-yenileme-kontrol-listesi"],
  },
  {
    serviceId: "email-setup",
    questions: [
      { question: "Alan adım var, web sitesi olmadan kurumsal e-posta kullanabilir miyim?", answer: "Evet. Etkin bir alan adı, uygun posta hizmeti ve doğru DNS ayarlarıyla web sitesinden bağımsız kurumsal e-posta kullanabilirsiniz." },
      { question: "Eski e-postalarımı kaybetmeden geçiş yapabilir miyim?", answer: "Önce mevcut kutuları, kota ve taşıma kapsamını belirler; yedekleme ve pilot geçiş seçeneklerini değerlendiririz. Hesaplar ve testler hazır olmadan posta yönlendirmesini değiştirmemek önemlidir. Sonuç mevcut sağlayıcı ve erişim koşullarına bağlıdır." },
      { question: "Telefon ve Outlook üzerinden e-posta kurulumu yapılır mı?", answer: "E-posta sağlayıcınızın desteklediği bağlantı ve doğrulama yöntemlerine göre bilgisayar ve mobil cihaz ayarlarını planlarız. Gönderme, alma ve bildirim davranışını birlikte test edebiliriz." },
    ],
    guideSlugs: ["kurumsal-e-posta-kurulumu", "web-sitesi-yenileme-kontrol-listesi"],
  },
  {
    serviceId: "microsoft-365",
    questions: [
      { question: "Microsoft 365 lisans seçiminde nelere bakmalıyım?", answer: "Kullanıcı sayısı, masaüstü Office uygulaması ihtiyacı, posta, ekip dosyaları ve güvenlik gereksinimleri plan seçimini etkiler. Güncel lisans özelliklerini ve ücretleri satın almadan önce birlikte değerlendiririz." },
      { question: "OneDrive ile SharePoint arasındaki fark nedir?", answer: "OneDrive kişisel çalışma dosyaları için, SharePoint ise ekiplerin ortak içerikleri ve belge alanları için kullanılabilir. Dosya sahipliği, erişim ve dış paylaşım politikaları kullanım amacına göre belirlenmelidir." },
      { question: "Mevcut Microsoft 365 ortamıma destek alabilir miyim?", answer: "Yeni kurulum şart değildir. Mevcut hesaplar, lisanslar, posta ve dosya paylaşımıyla ilgili ihtiyacı inceler, yetkili yöneticiyle onaylı çalışma kapsamını belirleriz." },
    ],
    guideSlugs: ["microsoft-365-kurulum-kontrol-listesi", "kurumsal-e-posta-kurulumu"],
  },
  {
    serviceId: "computer-support",
    questions: [
      { question: "Uzaktan hangi bilgisayar sorunları incelenebilir?", answer: "Yazılım ayarları, uygulama hataları, yazıcı kurulumu, e-posta ve bağlantı sorunları cihaz erişilebilir durumdaysa uzaktan değerlendirilebilir. Açılmayan cihaz veya fiziksel parça arızası için yerinde teknik servis gerekebilir." },
      { question: "Uzaktan bağlantıda güvenlik nasıl sağlanır?", answer: "Bağlantı yalnızca talep sahibinin bilgisi ve onayıyla başlatılmalı, kullanıcı oturumu izleyebilmeli ve gerektiğinde sonlandırabilmelidir. Banka ekranlarını, parolaları ve tek kullanımlık kodları paylaşmayın." },
      { question: "Bir işletmenin birden fazla cihazı için destek alabilir miyim?", answer: "Evet, cihaz sayısı, kullanıcıların yaşadığı sorunlar ve çalışma saatleri üzerinden kurumsal ihtiyacı değerlendirebiliriz. Düzenli destek veya yerinde müdahale beklentisi varsa kapsamı ayrıca görüşmek gerekir." },
    ],
    guideSlugs: ["uzaktan-bilgi-islem-destegi", "teknik-destek-talebi-hazirlama"],
  },
]);

export function getServiceDecisionContent(serviceId) {
  return serviceDecisionContent.find((item) => item.serviceId === serviceId);
}
