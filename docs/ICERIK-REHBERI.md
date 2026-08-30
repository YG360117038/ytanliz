# İçerik Doldurma Rehberi

Sitedeki tüm metinler **tek bir klasörden** yönetilir: `tools/content/`.
Sayfa dosyalarına dokunmadan içeriği buradan değiştirebilirsiniz.

Aşağıdaki listede ⚠️ ile işaretli her şey **örnek veridir ve yayına almadan
önce değiştirilmelidir.**

---

## 1. Zorunlu değişiklikler (yayın öncesi)

### `tools/content/site.ts`

| Alan | Şu an | Ne yapılmalı |
|---|---|---|
| `url` | `https://www.guvenpeyzaj.com` | ⚠️ Gerçek alan adı. SEO, sitemap ve paylaşım önizlemeleri buna bağlı. |
| `phone` / `phoneHref` | `+90 (216) 000 00 00` | ⚠️ Gerçek numara. `phoneHref` boşluksuz olmalı: `+902160000000` |
| `whatsappHref` | `wa.me/902160000000` | ⚠️ Gerçek WhatsApp numarası |
| `email` | `studyo@guvenpeyzaj.com` | ⚠️ Gerçek e-posta |
| `address` | Örnek adres | ⚠️ Gerçek adres — Google'ın yerel sonuçları bunu kullanır |
| `foundedYear` | `2009` | Gerçek kuruluş yılı |
| `serviceAreas` | 8 ilçe | Gerçekten çalıştığınız ilçeler. Yerel aramada en etkili alan. |
| `stats` | 16 yıl / 240+ proje / 2 yıl / 9 kişi | ⚠️ **Doğrulanabilir** rakamlar yazın. Abartılmış rakam, ilk görüşmede güveni yok eder. |
| `social` | Boş linkler | Gerçek hesaplar. Hesap yoksa satırı silin. |

### `tools/content/projects.ts`
⚠️ Beş proje de örnektir. Gerçek projelerle değiştirin. Her proje için gereken:
konum, yıl, künye (alan/süre/kapsam), **kısıt → karar → sonuç** metinleri,
malzeme listesi ve bitki paleti.

> Bu üçlü yapı sitenin en değerli parçasıdır. Rakiplerin çoğu galeri yayınlar;
> vaka çalışması yayınlamak asıl ayrışma noktanızdır (bkz. BRAND.md §3).

### `tools/content/testimonials.ts`
⚠️ Dört referans da örnektir. Gerçek müşteri görüşleriyle değiştirin ve
**her biri için yazılı izin alın.**

### `src/app/gizlilik/page.tsx`
⚠️ KVKK metni örnek taslaktır ve hukuki tavsiye değildir. Yayına almadan önce
bir hukuk danışmanına gerçek veri işleme süreçlerinize göre düzenletin.

### `tools/content/form.ts`
⚠️ Bütçe aralıklarını kendi fiyat seviyenize göre güncelleyin.

### `tools/content/trees.ts` — fidanlık kataloğu
⚠️ **Fiyat aralıkları yer tutucudur** (₺ / ₺₺ / ₺₺₺ / ₺₺₺₺). İki seçenek:
1. `priceBand` alanlarını gerçek fiyat aralıklarınızla değiştirin, ya da
2. Fiyat göstermek istemiyorsanız `site/assets/style.css` içinde
   `.size-table .price { display: none }` ekleyip tabloda yalnızca ölçü bırakın.

⚠️ Boy ve saksı ölçülerini kendi stokunuza göre güncelleyin. Olgun boy
(`matureHeight`) ölçek diyagramını doğrudan besler; yanlış değer yanlış
çizim üretir.

Yeni tür eklemek için dizinin sonuna aynı yapıda bir nesne ekleyip
`node tools/build.mjs` çalıştırmanız yeterli — katalog sayfası, tür
detay sayfası, sitemap kaydı ve filtre otomatik oluşur.

### Görseller
Site şu anda elle çizilmiş peyzaj illüstrasyonlarını kullanıyor. Gerçek
fotoğraflarınızı `site/assets/images/` klasörüne doğru isimle bırakıp
`node tools/build.mjs` çalıştırmanız yeterli — dosya adları ve önerilen
ölçüler `site/assets/images/README.md` içinde.

---

## 2. İsteğe bağlı düzenlemeler

- `tools/content/services.ts` — hizmet başlıkları, kapsam maddeleri, süreler
- `tools/content/process.ts` — beş adımlı süreç ve süreleri
- `tools/content/faq.ts` — sık sorulan sorular
- `site/assets/images/` — fotoğraflar (bkz. `site/assets/images/README.md`)

---

## 3. Form gönderimini bağlama

Site tamamen statiktir; sunucu tarafı kod yoktur. Form varsayılan olarak,
doldurulan bilgileri düzenli biçimde taşıyan bir **e-posta taslağı** açar —
yani hiçbir entegrasyon yapmadan da çalışır.

Talepleri doğrudan gelen kutunuza düşürmek isterseniz ücretsiz bir form
servisi bağlayın (Formspree, Web3Forms, Getform). `site/assets/script.js`
dosyasında `form.addEventListener("submit"` ile başlayan bölümü bulun ve
`window.location.href = "mailto:..."` satırını şununla değiştirin:

```js
fetch("https://formspree.io/f/XXXXXXX", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify({ summary: body }),
});
```

## 4. Metin yazarken üç kural (BRAND.md §4)

1. **Sıfat değil, veri yazın.** "Muhteşem bahçeler" değil, "420 m² eğimli
   araziyi üç terasa böldük".
2. **"Ücretsiz" kelimesinden kaçının.** Premium algıyı düşürür.
   "Ücretsiz keşif" yerine "Keşif ve ön değerlendirme".
3. **Fiyat sorusundan kaçmayın.** Aralık vermek premiumdur; "fiyat için
   arayın" demek değildir.

---

## 5. Yayına alma kontrol listesi

- [ ] `site.ts` içindeki tüm ⚠️ alanlar gerçek bilgiyle değişti
- [ ] Projeler gerçek işlerle değiştirildi
- [ ] Referanslar gerçek ve yazılı izinli
- [ ] KVKK metni hukuk danışmanından geçti
- [ ] Fidanlık fiyatları gerçek değerlerle güncellendi (`trees.ts`)
- [ ] Fotoğraflar `site/assets/images/` içine kondu
- [ ] Form endpoint'i bağlandı ve test gönderimi yapıldı
- [ ] `node tools/build.mjs` hatasız çalışıyor
- [ ] Google Search Console'a `sitemap.xml` gönderildi
- [ ] Google İşletme Profili açıldı (yerel aramanın en kritik adımı)
