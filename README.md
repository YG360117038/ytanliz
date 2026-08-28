# Güven Peyzaj — Kurumsal Web Sitesi

Peyzaj mimarlığı ve uygulama stüdyosu için premium konumlandırmalı,
tamamen statik üretilen kurumsal web sitesi.

**Slogan:** *Zamanla güzelleşen bahçeler.*

---

## Hızlı başlangıç

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statik çıktı: out/
```

`npm run build` sonunda oluşan **`out/` klasörü saf HTML/CSS/JS'tir.**
Node.js gerektirmez; olduğu gibi herhangi bir hostinge yüklenebilir:

- **cPanel / paylaşımlı hosting:** `out/` içeriğini `public_html`e kopyalayın
- **Netlify:** build komutu `npm run build`, yayın klasörü `out`
- **Vercel:** depoyu bağlamanız yeterli
- **GitHub Pages:** `out/` klasörünü yayınlayın

---

## Belgeler

| Dosya | İçerik |
|---|---|
| [`docs/BRAND.md`](docs/BRAND.md) | **Marka platformu.** Konumlandırma, ton, renk, tipografi, fotoğraf yönü, CTA dili. Her tasarım ve metin kararının dayanağı. |
| [`docs/ICERIK-REHBERI.md`](docs/ICERIK-REHBERI.md) | Yayın öncesi değiştirilmesi gereken tüm örnek veriler ve kontrol listesi. |
| [`public/images/README.md`](public/images/README.md) | Gereken fotoğrafların listesi, ölçüleri ve çekim yönü. |

> ⚠️ **Site şu anda örnek içerikle doludur.** Telefon, adres, projeler ve
> referanslar gerçek değildir. Yayına almadan önce `docs/ICERIK-REHBERI.md`
> dosyasındaki kontrol listesini uygulayın.

---

## İçerik nasıl değiştirilir

Tüm metinler `src/content/` altındadır; sayfa dosyalarına dokunmaya gerek yoktur.

```
src/content/
├── site.ts          # İletişim, adres, hizmet bölgeleri, kanıt rakamları, menü
├── services.ts      # Hizmetler (detay sayfaları otomatik üretilir)
├── projects.ts      # Projeler / vaka çalışmaları
├── process.ts       # Beş adımlı çalışma süreci
├── testimonials.ts  # Müşteri görüşleri
├── faq.ts           # Sık sorulan sorular
└── form.ts          # Form seçenekleri ve bütçe aralıkları
```

Bir hizmet veya proje eklemek için ilgili dizinin sonuna yeni bir nesne
eklemeniz yeterlidir — sayfası, menü bağlantısı ve sitemap kaydı otomatik oluşur.

---

## Görseller — üç katmanlı sistem

Site hiçbir koşulda boş görsel alanı göstermez. Her kare için sırayla şunlar denenir:

1. **`public/images/` içindeki yerel dosya** — nihai hedef, en hızlısı.
2. **Geçici önizleme** (`src/content/media.ts`) — yapay zekâ ile üretilmiş,
   harici bir CDN'den gelen görseller. ⚠️ Kalıcı çözüm değildir.
3. **Çizilmiş peyzaj sahnesi** (`src/components/ui/garden-scene.tsx`) —
   marka paletinde, elle kurgulanmış SVG illüstrasyon.

İllüstrasyon her zaman arka planda çizilir; fotoğraf onun üstüne biner ve
yüklendiğinde yumuşakça belirir. Böylece görsel yüklenemezse ziyaretçi kırık
ikon değil, tasarlanmış bir sahne görür ve sayfada kayma olmaz.

Fotoğrafı doğru isimle `public/images/` içine bırakmak yeterlidir; kodda
değişiklik gerekmez. Liste ve ölçüler için `public/images/README.md`.

### Çizilmiş sahneler hakkında

Dokuz sahne varyantı vardır (`hero`, `terrace`, `rooftop`, `pool`, `grove`,
`courtyard`, `material`, `evening`, `studio`). İki tasarım kuralına göre kurulurlar:

- **Az ama güçlü form.** Sahneler çoğunlukla ~400 piksellik kartlarda görünür;
  ince detay o ölçekte kaybolur. Her sahne birkaç büyük siluet üzerine kurulur.
- **Her varyanta ayrı günün saati.** Hepsi aynı koyulukta olursa ızgarada
  ayırt edilemezler. Terasta altın saat, çatıda mavi saat, koruda sabah pusu,
  avluda gölge — böylece her kart kendi değer aralığına sahip olur.

---

## Form gönderimi

Statik sitede sunucu yoktur. Form varsayılan olarak yanıtları düzenli biçimde
taşıyan bir e-posta taslağı açar, yani **entegrasyon olmadan da çalışır.**

Talepleri doğrudan almak için bir form servisi bağlayın:

```bash
# .env.local
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/XXXXXXX
```

---

## Teknik yapı

- **Next.js 16** (App Router) — `output: "export"` ile statik HTML üretimi
- **Tailwind CSS v4** — tasarım token'ları `src/app/globals.css` içindeki `@theme` bloğunda
- **TypeScript**
- Harici UI kütüphanesi yok; ikonlar satır içi SVG

### Kayda değer kararlar

- **Türkçe font desteği:** Playfair Display ve Inter, `latin-ext` alt kümesiyle
  yüklenir. Bu alt küme olmadan `ğ ü ş ı İ ö ç` bozuk render olur.
- **Görsel çözümleme sunucuda:** `src/lib/assets.ts` `node:fs` kullanır ve
  yalnızca sunucu bileşenlerinden çağrılır. Filtrelenebilir proje galerisi bir
  istemci bileşeni olduğundan, görsel yolları ona **prop olarak** geçirilir —
  aksi hâlde `node:fs` istemci paketine sızar ve build kırılır.
- **SSS için `<details>`:** Akordeon yerel HTML ile çalışır; JavaScript
  gerektirmez ve ekran okuyucularda doğru davranır.
- **Erişilebilirlik:** İçeriğe atlama bağlantısı, görünür odak halkaları,
  `aria-current`, `prefers-reduced-motion` desteği.

### Sayfa yapısı

```
/                                  Ana sayfa
/hizmetler/                        Hizmet listesi
/hizmetler/[slug]/                 6 hizmet detay sayfası
/projeler/                         Filtrelenebilir proje galerisi
/projeler/[slug]/                  5 vaka çalışması
/surec/                            Çalışma süreci
/hakkimizda/                       Stüdyo
/iletisim/                         Çok adımlı danışmanlık formu
/gizlilik/                         KVKK aydınlatma metni
/sitemap.xml, /robots.txt          Otomatik üretilir
```

---

## SEO

- Sayfa bazlı Türkçe başlık ve açıklamalar
- `LandscapingBusiness` ve `FAQPage` JSON-LD yapısal verisi
- Kırıntı navigasyonu için `BreadcrumbList`
- Otomatik `sitemap.xml` ve `robots.txt`
- Açık Grafik (Open Graph) ve Twitter kart etiketleri

**Yayın sonrası ilk iki iş:** Search Console'a sitemap göndermek ve
Google İşletme Profili açmak. Yerel aramada bu ikisinin getirisi,
site içi tüm optimizasyonların toplamından yüksektir.
