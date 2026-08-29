# Rakip Analizi

İncelenen dört adresten **ikisi firma, ikisi yayın platformudur** — bu ayrım
konumlandırma açısından önemli:

| Adres | Ne olduğu |
|---|---|
| nestpeyzaj.com | Peyzaj firması · 15 yıllık · kent meydanından villa bahçesine geniş ölçek |
| karaoglu.com.tr | Peyzaj firması · 30 yıllık · 10 ülkede proje · kurumsal/büyük ölçek |
| peyzax.com | **Dergi/yayın platformu** — rakip değil, sektör yayını |
| peyzaj.com | **Pazaryeri/platform** — rakip değil |

Yani Türkiye'de gerçek karşılaştırma noktası iki firma. İkisi de büyük ölçek ve
kıdem üzerinden konumlanıyor ("30. yıl", "15 yıllık deneyim").

---

## Ekran görüntülerinden çıkan bulgular

### Nest Peyzaj — hizmet menüsü

Sekiz başlık: Danışmanlık · Bakım · Tasarım ve Projelendirme · Bitkilendirme ·
Sulama ve Drenaj · **Rulo Çim** · Çatı Bahçeleri · **Dikey Bahçe**

**Bizde eksik olan ikisi vardı: rulo çim ve dikey bahçe.** İkisi de Türkiye'de
gerçek arama hacmi olan, müşterinin adıyla aradığı hizmetler. Eklendi.

### Nest Peyzaj — "Neden Nest Peyzaj?" bölümü

Altı fayda, çiçek yaprağı formunda bir diyagramın çevresinde: *Özgün ve Müşteri
Odaklı Tasarım · Geniş Hizmet Yelpazesi · 15 Yıllık Profesyonel Deneyim ·
Uzman Mimar Kadrosu · Doğa ve Teknoloji Uyumu · Teknik Danışmanlık ve Bakım*

Bu bölüm, `BRAND.md` §4'te tarif ettiğimiz **sıfat enflasyonunun** tam örneği:
"özgün", "uzman", "profesyonel" — hiçbiri kanıt taşımıyor ve hepsini her firma
yazabilir. Görsel tarafta da parlak fıstık yeşili ve bariz stok fotoğraf
(çit budayan model) kullanılmış; ikisi de premium algıyı düşüren tercihler.

**Karar: alınmadı.** Bizim karşılığı olan bölüm ("Bir bahçe, güven işidir")
sıfat yerine üç yazılı taahhüt veriyor: bütçe baştan yazılır, bitki listesi
türle belirtilir, iki yıl garanti.

### Karaoğlu Peyzaj — ana sayfa

- Tam ekran, **gerçek ve tanınır bir proje fotoğrafı** (Peninsula İstanbul kıyı
  peyzajı). Sayfanın en güçlü unsuru bu — `BRAND.md` §8'deki "fotoğraf işin
  %70'ini taşır" tespitini doğruluyor.
- Ortada yarı saydam yeşil kutu içinde slogan: *"Sıra Dışı Peyzaj Deneyimi
  Yaşatırız."*
- CTA: **"Ücretsiz Keşif Görüşmesi Ayarla"**
- Menüde **"Sektörler"** ve **"Kaynaklar" + "Blog"**
- Logoda **"30. yıl"** rozeti
- Hero slider (önceki/sonraki okları), dil seçici

---

## Alınan kararlar

| Bulgu | Karar | Gerekçe |
|---|---|---|
| Rulo çim hizmeti | **Alındı** | Gerçek arama hacmi, müşteri adıyla arıyor |
| Dikey bahçe hizmeti | **Alındı** | Aynı; ayrıca otel/ofis segmentine kapı açıyor |
| Kıdem rozeti | **Alındı** | Hero künye şeridinde "Kuruluş 2009" olarak |
| Gerçek proje fotoğrafı vurgusu | **Zaten var** | Fotoğraf sistemi ve çekim brief'i hazır |
| "Sektörler" segmentasyonu | **Ertelendi** | Değerli ama kapsam; bölge sayfaları önce geldi |
| Blog / Kaynaklar | **Ertelendi** | SEO getirisi yüksek, ayrı bir iş kalemi |
| "Ücretsiz keşif" dili | **Reddedildi** | `BRAND.md` §10: "ücretsiz" premium algıyı düşürür. Sektör normu olsa da konumlandırmamıza aykırı — bilinçli ayrışma. |
| Sıfat yüklü fayda listesi | **Reddedildi** | Kanıt taşımıyor; yerine yazılı taahhüt |
| Parlak fıstık yeşili + stok fotoğraf | **Reddedildi** | `BRAND.md` §6: sektör klişesi, ucuzlatıyor |
| Hero slider | **Reddedildi** | Dikkati böler, ilk yükleme hızını (LCP) düşürür |

**Not:** "Ücretsiz keşif" konusunda bilinçli olarak sektörün tersine gidiyoruz.
Bu, daha az ama daha nitelikli talep anlamına gelir. Hacim önceliğiniz olursa
bu kararı tersine çevirmek tek satırlık bir değişiklik (`src/content/site.ts`).
