/* ⚠️ ÖRNEK VERİ — gerçek müşteri görüşleriyle değiştirin.
   Yayına almadan önce her referans için yazılı izin alın.
   BRAND.md §4: İyi referans övgü değil, spesifik bir gözlem içerir. */

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  project: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Bizi ikna eden şey çizimler değil, ilk ziyaretteki dürüstlük oldu. İstediğimiz havuzlu kurgunun arazide su sorunu yaratacağını baştan söylediler ve alternatifini gösterdiler. İki kış geçti, bodrumda tek damla nem yok.",
    author: "M. Aydın",
    role: "Villa sahibi",
    project: "Yamaç Villa Bahçesi",
  },
  {
    quote:
      "Site yönetimi olarak en çok etapları merak ediyorduk; 250 haneyi kapatmadan nasıl çalışılacağını. Yürüyüş yolu hiçbir gün tamamen kapanmadı. Sulama faturasındaki düşüş de beklediğimizden fazla oldu.",
    author: "Yönetim Kurulu",
    role: "Çekmeköy'de bir konut sitesi",
    project: "Site Ortak Alan Yenilemesi",
  },
  {
    quote:
      "Daha önce iki kez teras yaptırdık, ikisinde de bitkiler ilk kışı çıkaramadı. Bu sefer rüzgârı kesmek yerine yavaşlattıklarını anlattılar. Fark buymuş.",
    author: "E. Korkmaz",
    role: "Daire sahibi",
    project: "Çatı Terası Dönüşümü",
  },
  {
    quote:
      "Teslimden sonra kaybolmamaları en değerli kısmı. Bakım ekibi her ziyaretten sonra fotoğraflı rapor gönderiyor; bahçeyi biz görmesek de durumunu biliyoruz.",
    author: "S. Demirtaş",
    role: "Villa sahibi",
    project: "Havuz Çevresi ve Akşam Peyzajı",
  },
];
