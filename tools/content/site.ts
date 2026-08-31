/* ------------------------------------------------------------------
   SİTE GENELİ BİLGİLER

   ⚠️  ÖRNEK (YER TUTUCU) VERİ
   Aşağıdaki telefon, e-posta ve adres bilgileri gerçek değildir.
   Yayına almadan önce bu dosyadaki `site` nesnesini gerçek bilgilerle
   güncelleyin — site genelindeki her yer buradan beslenir.
   Kontrol listesi için docs/ICERIK-REHBERI.md dosyasına bakın.
   ------------------------------------------------------------------ */

export const site = {
  name: "Güven Peyzaj",
  legalName: "Güven Peyzaj Mimarlık ve Uygulama",
  tagline: "Zamanla güzelleşen bahçeler.",
  shortDescription:
    "Hatay'da fidanlık ve peyzaj mimarlığı. Ağacı biz yetiştiriyoruz, bahçeyi peyzaj mimarımız kurguluyor.",
  description:
    "Güven Peyzaj, Hatay'da iki iş yapar: fidanlığında ağaç yetiştirip satar, peyzaj mimarıyla bahçe tasarlar ve uygular. Ağacı kendi yetiştirdiğimiz için projede yazan tür sahaya aynen gider. Antakya, Defne, İskenderun ve Arsuz başta olmak üzere bölgenin tamamında hizmet veriyoruz.",

  /** ⚠️ Yayına almadan önce gerçek alan adıyla değiştirin. */
  url: "https://www.guvenpeyzaj.com",

  foundedYear: 2009,

  /** ⚠️ Örnek iletişim bilgileri — değiştirin. 326, Hatay alan kodudur. */
  phone: "+90 (326) 000 00 00",
  phoneHref: "+903260000000",
  whatsappHref: "https://wa.me/903260000000",
  email: "studyo@guvenpeyzaj.com",

  /** ⚠️ Örnek adres — Google Haritalar ve JSON-LD bu bilgiyi kullanır. */
  address: {
    street: "Örnek Mahallesi, Peyzaj Caddesi No: 00",
    district: "Antakya",
    city: "Hatay",
    postalCode: "31000",
    country: "TR",
  },

  /** Google İşletme Profili ve JSON-LD için merkez konum (Antakya). */
  geo: { latitude: 36.2023, longitude: 36.1613 },

  /** Yerel SEO için hizmet verilen ilçeler.
   *  Sıralama, talep yoğunluğuna göredir; her birinin kendi sayfası vardır
   *  (bkz. src/content/regions.ts). */
  serviceAreas: [
    "Antakya",
    "Defne",
    "İskenderun",
    "Arsuz",
    "Belen",
    "Samandağ",
    "Kırıkhan",
    "Reyhanlı",
    "Dörtyol",
    "Payas",
    "Erzin",
    "Altınözü",
  ],

  openingHours: "Pazartesi – Cumartesi, 09.00 – 18.00",

  social: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/",
  },

  /** Güven şeridi — ekranın üstünde görünen kanıt rakamları.
   *  ⚠️ Abartmayın: bu rakamlar doğrulanabilir olmalıdır. */
  stats: [
    { value: "16", label: "yıllık geçmiş", suffix: "" },
    { value: "240", label: "tamamlanmış proje", suffix: "+" },
    { value: "60", label: "türlük fidanlık", suffix: "+" },
    { value: "2", label: "yıl bitki garantisi", suffix: "" },
  ],
} as const;

export const navigation = [
  { href: "/agaclar/", label: "Fidanlık" },
  { href: "/hizmetler/", label: "Hizmetler" },
  { href: "/projeler/", label: "Projeler" },
  { href: "/bolgeler/", label: "Bölgeler" },
  { href: "/surec/", label: "Süreç" },
  { href: "/hakkimizda/", label: "Stüdyo" },
  { href: "/iletisim/", label: "İletişim" },
] as const;

/** BRAND.md §10 — birincil eylem çağrısı dili her yerde aynı olmalı. */
/* İki kol, iki ayrı niyet. Ana sayfadaki çatal bu ikisini ayırır:
   fidan alan hızlı karar verir ve ölçü/fiyat arar; peyzaj müşterisi
   uzun karar verir ve güven arar. Aynı sayfada aynı dille konuşmazlar. */
export const branches = [
  {
    href: "/agaclar/",
    eyebrow: "Fidanlık",
    title: "Ağaç almak istiyorum",
    body: "Her tür boy, saksı ölçüsü ve olgun boyuyla listelenmiş. Zeytinden defneye, narenciyeden serviye.",
    action: "Kataloğu görün",
  },
  {
    href: "/hizmetler/",
    eyebrow: "Peyzaj mimarlığı",
    title: "Bahçemi tasarlatmak istiyorum",
    body: "Peyzaj mimarımız araziyi etüt eder, projeyi çizer; uygulamayı da aynı ekip yapar.",
    action: "Nasıl çalıştığımızı görün",
  },
] as const;

export const primaryCta = {
  href: "/iletisim/",
  label: "Tasarım Görüşmesi Planlayın",
  labelShort: "Görüşme Planlayın",
} as const;
