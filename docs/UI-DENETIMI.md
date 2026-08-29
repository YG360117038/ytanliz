# UI/UX Denetimi

Site, [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
kural setine (119 UX kılavuzu, 10 öncelik kategorisi) göre denetlendi.
Bu belge neyin uygulandığını, neyin **bilinçli olarak reddedildiğini** kaydeder.

---

## Reddedilen: otomatik tasarım sistemi önerisi

Aracın `--design-system` üreticisi iki denemede de bu işe uymayan sonuç verdi:

| Deneme | Önerilen desen | Önerilen stil | Palet |
|---|---|---|---|
| "landscape architecture premium studio" | Scroll-Triggered Storytelling | Minimalism & Swiss (*"Best For: Enterprise apps, dashboards, SaaS"*) | Saf siyah `#000000` + beyaz |
| "luxury organic garden wellness earthy" | Enterprise Gateway (*"Contact Sales" + "Login" CTA*) | Yine Minimalism & Swiss | Kırmızı `#FF4D4D` + mavi `#4D94FF` |

Kataloğu SaaS/kurumsal ürünlere göre ağırlıklı; peyzaj mimarlığı için eşleşme
bulamıyor. Aracın kendi sözleşmesi bu durumu tarif ediyor: *"Retry once… If that
retry fails, state that no verified match was found. Do not persist unverified
output."* Bu yüzden çıktı **uygulanmadı**; `docs/BRAND.md` yerinde kaldı.

Tek geçerli sinyal, ikinci denemenin tipografi önerisiydi (Lora / Raleway —
*"wellness, spa, organic"*). Serif başlık + sans gövde mantığı bizim
Playfair Display / Inter seçimimizle zaten aynı yönde.

---

## Uygulanan düzeltmeler

### 1. Renk kontrastı (Erişilebilirlik — KRİTİK)

Ölçüm sonucu üç gerçek WCAG AA hatası bulundu. Küçük metinlerde 4.5:1 gerekir:

| Öğe | Önce | Oran | Sonra | Oran |
|---|---|---|---|---|
| `.eyebrow` (12px, açık zemin) | `#A98B5C` | **3.03** ✗ | `#6F5B3B` | 6.12 ✓ |
| `.eyebrow` (koyu zemin) | `#A98B5C` | **4.44** ✗ | `#C4A97D` | 6.32 ✓ |
| Meta metin (kağıt zemin) | `#6B7C63` | **4.22** ✗ | `#56634F` | 6.01 ✓ |
| Meta metin (kum zemin) | `#6B7C63` | **3.50** ✗ | `#56634F` | 4.99 ✓ |

`sage-500` ve `brass-500` artık yalnızca dekoratif öğelerde (çizgi, ok, ikon)
kullanılıyor; onlar için 3:1 metin dışı eşiği geçerli.

Eyebrow rengi zemine göre otomatik seçilir: koyu bölümler kendilerini
`data-tone="dark"` ile işaretler, CSS gerisini halleder.

### 2. Form (Formlar & Geri Bildirim)

En çok boşluk buradaydı. Uygulanan kurallar:

- **`error-placement`** — hata artık formun altında değil, ait olduğu alanın
  hemen altında; `aria-describedby` ile girdiye bağlı, `aria-invalid` işaretli.
- **`focus-management`** — doğrulama hatasında odak otomatik olarak hatalı alana
  taşınır. Kullanıcı hatayı aramak zorunda kalmaz.
- **`error-clarity`** — mesajlar sorunu değil çözümü söyler:
  *"Yaklaşık alanı yazın — tahmini bir sayı yeterli."*
- **`color-not-only`** — hata mesajları ikonla birlikte; renk tek başına anlam taşımaz.
- **`required-indicators`** — zorunlu alanlar `*` ile işaretli, altta açıklaması var.
- **`input-type-keyboard` / `autofill-support`** — `type="tel"`, `type="email"`,
  `inputMode="numeric"`, `autoComplete` nitelikleri.

### 3. Odak ve klavye

- **`focus-not-obscured`** (WCAG 2.2 AA) — sabit başlık, klavyeyle odaklanan
  öğeyi örtüyordu. `scroll-padding-top: 6.5rem` ile pay bırakıldı.
- **`focus-on-route-change`** — tek sayfa gezinmede odak eski sayfada kalıyordu;
  artık rota değişince ana içeriğe taşınıyor (ilk yüklemede müdahale edilmez).
- **`cursor-pointer`** — `<button>` varsayılan imleci "default"; tıklanabilirlik
  görsel olarak belirsizdi.
- **`tap-delay`** — `touch-action: manipulation` ile dokunmatikteki ~300ms gecikme kaldırıldı.

### 4. Tipografi

- **`number-tabular`** — güven şeridi rakamları ve proje yılları sabit genişlikte;
  sütunlar kaymıyor.
- **`long-token-wrapping`** — e-posta ve adres gibi uzun belirteçler dar ekranda
  taşmak yerine satır atlıyor (`overflow-wrap: anywhere`), normal metne dokunulmuyor.

---

## Zaten karşılanan kurallar

`skip-links` · `focus-states` · `alt-text` · `heading-hierarchy` (tek h1, atlama yok) ·
`reduced-motion` · `viewport-units` (`svh`) · `readable-font-size` (17px) ·
`line-height` (1.7) · `heading-line-balance` · `mobile-first` · `container-width` ·
`multi-step-progress` · `submit-feedback` · `input-labels` · `escape-routes` ·
`nav-state-active` · `breadcrumb-web` · `image-dimension` (oran kutuları) ·
`font-loading` (`display: swap`) · `no-emoji-icons` (tümü satır içi SVG)

## Doğrulama

Tarayıcıda ölçülerek doğrulandı:

```
eyebrow açık zemin   rgb(111, 91, 59)   = #6F5B3B  ✓
eyebrow koyu zemin   rgb(196, 169, 125) = #C4A97D  ✓
buton imleci         pointer                       ✓
form hatası          #projectType-error alanda     ✓
odak                 INPUT #projectType            ✓
aria-describedby     projectType-error             ✓
başlık hiyerarşisi   1 adet h1, atlama yok         ✓
```
