# Güven Peyzaj — Hatay Fidanlık ve Peyzaj Mimarlığı

Düz HTML web sitesi. **Derleme aracı, çerçeve ve bağımlılık yoktur.**
`site/` klasöründeki dosyaları olduğu gibi hostinginize yükleyebilir,
herhangi bir metin editörüyle açıp düzenleyebilirsiniz.

**Slogan:** *Zamanla güzelleşen bahçeler.*

İki kollu bir iş: **fidanlıkta ağaç yetiştirilip satılıyor**, **peyzaj
mimarıyla bahçe tasarlanıp uygulanıyor.** Site bu ikisini gizlemez — ana
sayfa net bir çatalla başlar, çünkü iki müşteri farklı şey arar: fidan
alan ölçü ve fiyat, bahçe yaptıran güven ve portfolyo.

---

## Yayına alma

`site/` klasörünün **içeriğini** sunucunuza kopyalayın:

- **cPanel / paylaşımlı hosting (önerilen):** `site/` içindekileri `public_html`
  klasörüne yükleyin. PHP çalıştığı için iletişim formu ve hava durumu katmanı
  olduğu gibi çalışır.
- **Netlify / Vercel / Cloudflare Pages:** sayfalar çalışır, **form çalışmaz** —
  aşağıdaki uyarıyı okuyun.

Veritabanı veya Node.js kurulumu gerekmez.

### ⚠️ `.php` dosyaları statik barındırıcılarda ÇALIŞMAZ

`site/` klasöründe iki PHP dosyası var:

| Dosya | İşi | PHP yoksa ne olur |
|---|---|---|
| `gonder.php` | iletişim formunun alıcısı | Form tamamen kırılır: ziyaretçi **"Bağlantı kurulamadı"** görür, talep hiçbir yere ulaşmaz |
| `hava.php` | ana sayfanın hava durumu/tema katmanı | Sayfa bozulmaz, hava katmanı hiç açılmaz |

Netlify, Vercel ve Cloudflare Pages statik barındırıcıdır: `.php` dosyasını
**yorumlamaz**, ziyaretçiye **kaynak kod olarak indirtir**. İki sonucu var:

1. `gonder.php` adresine yapılan POST isteği, PHP'nin çalıştırılması yerine
   dosyanın kendisini döndürür (ya da 405 verir); form çalışmaz.
2. `hava.php` içine OpenWeatherMap anahtarınızı **yazdıysanız**, o anahtar
   `https://siteniz/hava.php` adresinden **herkese açık** hâle gelir.
   Bu yüzden `hava.php` anahtarı önce `GP_OWM_ANAHTAR` ortam değişkeninden
   okur; anahtarı dosyaya gömmek yerine hostinginizin ortam değişkeni
   ayarını kullanın (cPanel > "Environment Variables" veya `.htaccess`'te
   `SetEnv GP_OWM_ANAHTAR ...`).

**Formun çalışması gerekiyorsa PHP çalıştıran bir hosting (cPanel / paylaşımlı
hosting) kullanın.** Statik barındırıcıda kalmak isterseniz formu o platformun
kendi form servisine bağlamanız gerekir; bu depo öyle bir kurulum içermez.

## Yerel önizleme

Sayfalar varlıklara kök yolla bağlanır (`/assets/style.css`). Bu, hostingde
doğru çalışan biçimdir; ancak dosyayı çift tıklayıp açtığınızda tarayıcı
kök yolu bulamaz. Yerelde görmek için küçük sunucuyu çalıştırın:

```bash
node tools/serve.mjs      # → http://localhost:4173
```

Node.js kurulu değilse Python da yeterlidir:

```bash
cd site && python3 -m http.server 4173
```

---

## Klasör yapısı

```
site/                     ← YAYINLANACAK KLASÖR
├── index.html            Ana sayfa
├── agaclar/              Fidanlık kataloğu + 14 tür sayfası
├── hizmetler/            Hizmet listesi + 8 detay sayfası
├── projeler/             Proje listesi + 5 vaka çalışması
├── bolgeler/             Bölge listesi + 9 ilçe sayfası
├── surec/  hakkimizda/  iletisim/  gizlilik/
├── 404.html  sitemap.xml  robots.txt
└── assets/
    ├── style.css         Tüm stiller (elle yazılmış, yorumlu)
    ├── script.js         Menü, form, filtre, animasyon
    ├── fonts.css + fonts/  Yerel fontlar (Google'a bağlı değil)
    ├── scenes/           9 peyzaj illüstrasyonu (SVG)
    └── images/           Gerçek fotoğraflarınız buraya

tools/                    ← İSTEĞE BAĞLI yardımcılar
├── build.mjs             Sayfaları yeniden üretir
├── serve.mjs             Yerel önizleme sunucusu
└── content/              Metinler (başlık, hizmet, proje, bölge…)

docs/                     Marka platformu ve rehberler
```

---

## İçeriği değiştirmenin iki yolu

### 1. Doğrudan HTML'i düzenleyin

`site/` içindeki dosyalar sıradan HTML'dir. Bir telefon numarasını,
bir başlığı ya da bir paragrafı değiştirmek için dosyayı açıp yazmanız
yeterli. Hiçbir komut çalıştırmanız gerekmez.

### 2. Toplu değişiklik için üreticiyi kullanın

Menüye yeni bir bağlantı eklemek ya da telefon numarasını değiştirmek gibi
**her sayfada tekrarlanan** bir düzenlemede 31 dosyayı elle güncellemek
yorucudur. Bu durumda metni `tools/content/` içinde bir kez değiştirip
sayfaları yeniden üretin:

```bash
node tools/build.mjs
```

| Dosya | İçerik |
|---|---|
| `tools/content/site.ts` | İletişim, adres, hizmet bölgeleri, menü |
| `tools/content/trees.ts` | Fidanlık kataloğu — 14 tür |
| `tools/content/services.ts` | 8 hizmet |
| `tools/content/projects.ts` | 5 proje / vaka çalışması |
| `tools/content/regions.ts` | 9 ilçe sayfası |
| `tools/content/process.ts` | Beş adımlı süreç |
| `tools/content/testimonials.ts` | Müşteri görüşleri |
| `tools/content/faq.ts` | Sık sorulan sorular |
| `tools/content/form.ts` | Form seçenekleri ve bütçe aralıkları |

> Üretici, `site/` içindeki sayfaları **tamamen yeniden yazar.** HTML'i elle
> düzenlediyseniz ve sonra üreticiyi çalıştırırsanız, elle yaptığınız
> değişiklikler kaybolur. İkisini karıştırmayın: ya HTML'i düzenleyin,
> ya içerik dosyalarını.

---

## Görseller

Site şu anda **elle çizilmiş 9 peyzaj illüstrasyonu** kullanıyor
(`site/assets/scenes/`). Bunlar geçici değil, tasarımın parçasıdır —
fotoğraf yokken sayfa boş kalmaz.

Gerçek fotoğraflarınızı `site/assets/images/` klasörüne doğru isimle
bırakıp `node tools/build.mjs` çalıştırdığınızda site otomatik olarak
fotoğrafları kullanır. Dosya adları ve önerilen ölçüler:
[`site/assets/images/README.md`](site/assets/images/README.md)

---

## Form

Sunucu tarafı kod yoktur. Form, doldurulan bilgileri düzenli biçimde
taşıyan bir **e-posta taslağı** açar. Talepleri doğrudan bir gelen kutusuna
düşürmek isterseniz ücretsiz bir form servisi (Formspree, Web3Forms)
bağlayabilirsiniz — `site/assets/script.js` içindeki `form.addEventListener("submit"…)`
bölümünü değiştirmek yeterlidir.

JavaScript kapalıyken de form görünür ve okunur kalır; adımlara bölünme ve
alan bazlı doğrulama JavaScript ile devreye giren iyileştirmelerdir.

---

## Belgeler

| Dosya | İçerik |
|---|---|
| [`docs/BRAND.md`](docs/BRAND.md) | **Marka platformu.** Konumlandırma, ton, renk, tipografi, fotoğraf yönü, CTA dili. Her tasarım kararının dayanağı. |
| [`docs/ICERIK-REHBERI.md`](docs/ICERIK-REHBERI.md) | Yayın öncesi değiştirilmesi gereken örnek veriler ve kontrol listesi. |
| [`docs/UI-DENETIMI.md`](docs/UI-DENETIMI.md) | Erişilebilirlik denetimi: kontrast ölçümleri, form ve odak düzeltmeleri. |
| [`docs/RAKIP-ANALIZI.md`](docs/RAKIP-ANALIZI.md) | Rakip incelemesi; neyin alındığı ve neyin bilinçli reddedildiği. |

> ⚠️ **Site örnek içerikle doludur.** Telefon, adres, projeler ve referanslar
> gerçek değildir. Yayına almadan önce `docs/ICERIK-REHBERI.md` dosyasındaki
> kontrol listesini uygulayın.

---

## Teknik notlar

- **Tasarım dili.** Yuvarlatılmış kartlar, kenardan içeri çekilmiş bloklar,
  yüzen koyu başlık şeridi, iki tonlu başlıklar (koyu + soluk yarı) ve canlı
  yeşil aksan. Renkler WCAG AA ölçülerek seçildi.
- **Yerel fontlar.** Plus Jakarta Sans site içinde barındırılır;
  Google Fonts'a bağımlılık yoktur. Hem daha hızlı hem de ziyaretçinin IP
  adresi üçüncü tarafa gitmez (KVKK).
- **Türkçe karakterler.** Fontun yalnızca `latin` ve `latin-ext` alt kümeleri
  alınmıştır (292 KB); ğ ü ş ı İ ö ç eksiksiz görünür.
- **JavaScript'siz çalışır.** Animasyonlu içerik varsayılan olarak
  görünürdür; gizleme kuralı yalnızca JavaScript varken devreye girer.
  Arama motoru botları ve JS kapalı tarayıcılar tüm içeriği görür.
- **Erişilebilirlik.** Kontrast oranları WCAG AA ölçülerek seçildi,
  odak halkaları görünür, form hataları alanın yanında ve odak taşınıyor,
  `prefers-reduced-motion` destekleniyor.

## SEO

- Sayfa bazlı Türkçe başlık ve açıklamalar
- `LandscapingBusiness` yapısal verisi: Antakya koordinatı, 80 km hizmet yarıçapı
- Her ilçe sayfasında `AdministrativeArea` hedefli `Service` şeması
- `FAQPage` ve `BreadcrumbList` şemaları
- `sitemap.xml` ve `robots.txt`

**Yayın sonrası ilk iki iş:** Google İşletme Profili açmak (Antakya adresiyle)
ve Search Console'a sitemap göndermek. Yerel aramada bu ikisinin getirisi,
site içi tüm optimizasyonların toplamından yüksektir.
