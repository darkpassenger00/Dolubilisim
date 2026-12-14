# İçerik yönetimi

Hizmet sayfaları ve SEO rehberleri tek birer düzenlenebilir veri kataloğundan oluşturulur. İçerik değişikliklerini GitHub'da incelemek ve geri almak kolay olsun diye yeni bir CMS bağımlılığı eklenmemiştir.

## Hizmet ekleme veya düzenleme

Hizmet kataloğu `lib/site-content.mjs` içindeki `services` dizisidir. Her hizmet için:

- `id`: URL'de kullanılan, küçük harfli ve sabit kimlik. Örneğin `microsoft-365`.
- `audience`: `individual`, `business` veya `both`. Bu değer formdaki hizmet seçeneklerini ve sayfadaki kitle etiketini belirler.
- `title` ve `detail`: Kart, hizmet sayfası ve meta açıklamasında kullanılan metinler.
- `relatedServiceIds`: Sayfanın altındaki ilgili hizmet bağlantıları.
- `safetyNotice`: Yalnızca özel güvenlik veya rıza notu gereken hizmetlerde kullanılır.

Yeni `id` değerini değiştirmek mevcut bağlantıları etkiler. Her hizmetin en az bir geçerli ilgili hizmet kimliği olduğundan emin olun. Katalog, ana sayfa kartlarını, statik hizmet sayfalarını, metadata'yı ve site haritası adreslerini otomatik üretir.

### Hizmet sayfasından destek talebine geçiş

Hizmet detay sayfasındaki destek bağlantıları `/?hizmet=<hizmet-id>#iletisim` biçimini kullanır. `hizmet` değeri katalogdaki sabit `id` ile eşleştiğinde talep formu hizmeti ve uygun müşteri türünü otomatik seçer. Örneğin `/?hizmet=microsoft-365#iletisim` bağlantısı Kurumsal ve Microsoft 365 seçimini hazırlar. `both` kapsamındaki ortak hizmetler formda Bireysel seçimiyle açılır; ziyaretçi müşteri türünü değiştirebilir. Otomatik seçim sadece formu kolaylaştırır: form yalnızca ziyaretçi gönderdiğinde PHP üzerinden destek ekibine iletilir.

## Rehber ekleme veya düzenleme

Rehber kataloğu `lib/seo-guides.mjs` içindeki `seoGuides` dizisidir. Her kayıtta:

- `slug`: Değiştirilmemesi tercih edilen URL kimliği.
- `title`, `description`, `category`: Sayfa başlığı, arama açıklaması ve kategori.
- `readingTime`, `publishedAt`, `updatedAt`: Tahmini okuma süresi, yayın tarihi ve içeriğin son güncellendiği tarih (`YYYY-AA-GG`). İçeriği düzenlediğinizde `updatedAt` değerini de güncelleyin; sitemap bu tarihi arama motorlarına iletir.
- `sections`: Başlıklar ve paragraf dizileri.
- `sources`: Kullanılan kaynakların başlığı ve tam URL'si. Kaynak gereken rehberlerde birincil, güncel ve güvenilir sayfaları ekleyin.

Rehber içeriği ana sayfadaki rehber kartına, statik rehber sayfasına, arama metadata'sına ve site haritasına otomatik yansır. SEO metinlerinde sıralama garantisi veya doğrulanmamış başarı iddiaları kullanmayın.

## Kontrol listesi

İçerik değişikliğinden sonra:

1. Türkçe yazımı ve bağlantı kimliklerini kontrol edin.
2. Hizmetlerde kitle seçimini ve ilgili bağlantıların geçerliliğini doğrulayın.
3. Rehberlerde yayın tarihini, bölümlerin başlıklarını ve kaynak URL'lerini gözden geçirin.
4. `npm test` ve `npm run build` çalıştırın; oluşturulan hizmet/rehber sayfalarının build çıktısında yer aldığını kontrol edin.

## İletişim bilgileri

Resmî e-posta, telefon ve WhatsApp bilgilerini doğrulamadan içeriklere eklemeyin. Telefon ve WhatsApp bağlantıları `.env.example` içinde açıklanan `NEXT_PUBLIC_SUPPORT_PHONE` ve `NEXT_PUBLIC_WHATSAPP_NUMBER` değişkenleri ile yapılandırılır. Değerler boşken bu bağlantılar gösterilmez. Talep formu `/support.php` adresine JSON gönderir; alıcı ve SMTP yapılandırması sunucu tarafında tutulur. SMTP kimlik bilgileri Git deposuna eklenmemelidir.
