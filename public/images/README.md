# Fotoğraf klasörü

Site, buradaki dosyaları **otomatik olarak** algılar. Dosyayı doğru isimle bu
klasöre bırakmak yeterlidir — kodda hiçbir değişiklik gerekmez.

Bir fotoğraf yoksa site boş kalmaz: önce `src/content/media.ts` içindeki geçici
önizleme adresi, o da yüklenemezse marka paletinde çizilmiş bir peyzaj
illüstrasyonu gösterilir. Yerel dosya bulunduğu anda ikisi de devre dışı kalır.

Uzantı esnektir: `.jpg`, `.jpeg`, `.png`, `.webp` veya `.avif` kabul edilir.
En iyi sonuç için **`.webp`** önerilir (aynı kalitede yaklaşık yarı boyut).

## Gereken dosyalar

| Dosya adı | Oran | Önerilen genişlik | Ne olmalı |
|---|---|---|---|
| `hero-ana.jpg` | 21:9 | 2400 px+ | Ana sayfa açılış karesi. Altın saatte, yüksek açıdan çekilmiş geniş villa bahçesi. Sitenin en önemli tek görseli. |
| `proje-yamac-villa.jpg` | 4:3 | 1600 px+ | Eğimli, teraslanmış bahçe; taş istinat duvarları. |
| `proje-cati-terasi.jpg` | 4:3 | 1600 px+ | Çatı/teras bahçesi, ahşap deck, akşam aydınlatması. |
| `proje-havuz-cevresi.jpg` | 4:3 | 1600 px+ | Havuz çevresi peyzajı, akşam ışığı. |
| `proje-site-ortak-alan.jpg` | 4:3 | 1600 px+ | Site ortak yeşil alanı, yürüyüş yolu, olgun ağaçlar. |
| `proje-ic-avlu.jpg` | 4:3 | 1600 px+ | Küçük iç avlu, su öğesi, gölge bitkileri. |
| `studyo-saha.jpg` | 3:2 | 1600 px+ | Çalışma masası / saha: teknik çizim, malzeme numuneleri. |
| `malzeme-detay.jpg` | 4:5 | 1200 px+ | Makro malzeme detayı: taş ve ahşap birleşimi. |
| `yasam-aksam.jpg` | 16:9 | 2000 px+ | Akşam bahçede yaşam anı; ışıklar, masa. |

## Çekim yönü (docs/BRAND.md §8)

**Yapın**
- Altın saatte çekin — uzun gölgeler, sıcak ışık
- Drone ile üstten kare alın; tasarımın geometrisi ancak yukarıdan okunur
- Malzeme makroları çekin: taş dokusu, ahşap damarı, su yüzeyi
- Aynı açıdan **teslim** ve **3 yıl sonra** karelerini biriktirin —
  markanın ana iddiasının tek gerçek kanıtı budur

**Yapmayın**
- Aşırı doygun HDR ve neon yeşil çim
- Filigranlı veya bariz stok görsel
- Dar açı telefon kareleri
- Poz vermiş gülümseme; insan varsa yaşam anı olarak, çoğunlukla arkadan

**Renk grading:** Tüm site tek bir grading altında olmalı — düşük doygunluk,
sıcak yeşiller, derin gölge. Farklı grading'lerdeki fotoğraflar yan yana
geldiğinde premium algı anında düşer.

## Sosyal paylaşım görseli

`hero-ana.jpg` aynı zamanda WhatsApp / LinkedIn / X önizlemesinde kullanılır.
İdeal olarak 1200×630 px bir kırpımını `og-image.jpg` olarak eklemek daha iyi
sonuç verir (bu durumda `src/app/layout.tsx` içindeki `openGraph.images`
alanını güncelleyin).
