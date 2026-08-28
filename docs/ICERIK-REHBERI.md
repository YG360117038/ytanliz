# İçerik Doldurma Rehberi

Sitedeki tüm metinler **tek bir klasörden** yönetilir: `src/content/`.
Sayfa dosyalarına dokunmadan içeriği buradan değiştirebilirsiniz.

Aşağıdaki listede ⚠️ ile işaretli her şey **örnek veridir ve yayına almadan
önce değiştirilmelidir.**

---

## 1. Zorunlu değişiklikler (yayın öncesi)

### `src/content/site.ts`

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

### `src/content/projects.ts`
⚠️ Beş proje de örnektir. Gerçek projelerle değiştirin. Her proje için gereken:
konum, yıl, künye (alan/süre/kapsam), **kısıt → karar → sonuç** metinleri,
malzeme listesi ve bitki paleti.

> Bu üçlü yapı sitenin en değerli parçasıdır. Rakiplerin çoğu galeri yayınlar;
> vaka çalışması yayınlamak asıl ayrışma noktanızdır (bkz. BRAND.md §3).

### `src/content/testimonials.ts`
⚠️ Dört referans da örnektir. Gerçek müşteri görüşleriyle değiştirin ve
**her biri için yazılı izin alın.**

### `src/app/gizlilik/page.tsx`
⚠️ KVKK metni örnek taslaktır ve hukuki tavsiye değildir. Yayına almadan önce
bir hukuk danışmanına gerçek veri işleme süreçlerinize göre düzenletin.

### `src/content/form.ts`
⚠️ Bütçe aralıklarını kendi fiyat seviyenize göre güncelleyin.

### `src/content/media.ts`
⚠️ Bu dosyadaki adresler, yapay zekâ ile üretilmiş **geçici** görselleri harici
bir CDN'den çeker. Gerçek proje fotoğraflarınızı `public/images/` içine
koyduğunuzda bu adresler kendiliğinden devre dışı kalır. Yayına almadan önce
ya fotoğraflarınızı yerleştirin ya da bu dosyadaki `previews` nesnesini boşaltın —
harici bir CDN'e kalıcı bağımlılık bırakmayın.

---

## 2. İsteğe bağlı düzenlemeler

- `src/content/services.ts` — hizmet başlıkları, kapsam maddeleri, süreler
- `src/content/process.ts` — beş adımlı süreç ve süreleri
- `src/content/faq.ts` — sık sorulan sorular
- `public/images/` — fotoğraflar (bkz. `public/images/README.md`)

---

## 3. Form gönderimini bağlama

Site statiktir; sunucusu yoktur. Form varsayılan olarak, tüm yanıtları düzenli
biçimde taşıyan bir **e-posta taslağı** açar — yani entegrasyon yapılmadan da
çalışır.

Talepleri doğrudan e-postanıza düşürmek için ücretsiz bir form servisi bağlayın
(Formspree, Web3Forms, Getform vb.):

```bash
# .env.local dosyası oluşturun
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/XXXXXXX
```

Ardından `npm run build` çalıştırın. Form artık doğrudan POST edecektir.

---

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
- [ ] Fotoğraflar `public/images/` içine kondu
- [ ] `src/content/media.ts` içindeki geçici CDN adresleri kaldırıldı
- [ ] Form endpoint'i bağlandı ve test gönderimi yapıldı
- [ ] `npm run build` hatasız çalışıyor
- [ ] Google Search Console'a `sitemap.xml` gönderildi
- [ ] Google İşletme Profili açıldı (yerel aramanın en kritik adımı)
