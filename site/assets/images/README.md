# Fotoğraf klasörü

Bu klasöre doğru isimle bir fotoğraf bırakırsanız, site o alanda çizilmiş
illüstrasyon yerine fotoğrafı gösterir. Kodda değişiklik gerekmez —
`node tools/build.mjs` komutunu bir kez çalıştırmanız yeterli.

Uzantı esnektir: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.
En iyi sonuç için **`.webp`** önerilir (aynı kalitede yaklaşık yarı boyut).

## Dosya adları

| Dosya | Oran | Genişlik | Ne olmalı |
|---|---|---|---|
| `hero` | 21:9 | 2400 px+ | Ana sayfa açılış karesi. Altın saatte, yüksek açıdan geniş villa bahçesi. |
| `malzeme` | 4:5 | 1200 px+ | Makro malzeme detayı: taş ve ahşap birleşimi. |
| `studyo` | 3:2 | 1600 px+ | Çalışma masası / saha: teknik çizim, malzeme numuneleri. |
| `aksam` | 16:9 | 2000 px+ | Akşam bahçede yaşam anı; ışıklar, masa. |
| `yamac-villa-bahcesi` | 4:3 | 1600 px+ | Proje fotoğrafı — eğimli teraslı bahçe. |
| `cati-terasi-donusumu` | 4:3 | 1600 px+ | Proje fotoğrafı — çatı terası. |
| `havuz-cevresi-aksam-peyzaji` | 4:3 | 1600 px+ | Proje fotoğrafı — havuz çevresi. |
| `site-ortak-alan-yenilemesi` | 4:3 | 1600 px+ | Proje fotoğrafı — site ortak alanı. |
| `ic-avlu-su-bahcesi` | 4:3 | 1600 px+ | Proje fotoğrafı — iç avlu. |

Proje fotoğraflarının dosya adı, projenin adres kısmıyla (slug) aynıdır.
Yeni proje eklerseniz adı `tools/content/projects.ts` içindeki `slug`
değeriyle aynı olmalıdır.

## Çekim yönü

Ayrıntılı çekim rehberi için `docs/BRAND.md` §8'e bakın. Özet:

**Yapın** — altın saatte çekin, drone ile üstten kare alın, malzeme makroları
çekin, aynı açıdan teslim ve 3 yıl sonra karelerini biriktirin.

**Yapmayın** — aşırı doygun HDR, neon yeşil çim, filigranlı stok görsel,
dar açı telefon kareleri.

Tüm fotoğraflar tek bir renk düzenlemesi (grading) altında olmalı; farklı
grading'deki kareler yan yana geldiğinde premium algı düşer.
