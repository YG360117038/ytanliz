/* SSS — BRAND.md §9: alıcının son itirazlarını karşılar.
   Fiyat sorusundan kaçmak premium değildir; net aralık vermek premiumdur. */

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "Bir bahçe projesi ne kadara mal olur?",
    answer:
      "Uygulama dahil projelerimiz genellikle metrekare başına belirli bir aralıkta seyreder; toplam bütçe alanın büyüklüğüne, kot farkına ve sert zemin oranına göre değişir. Bu kalemlerin en pahalısı istinat, drenaj ve sert zemin işleridir — bitki maliyeti çoğu projede toplamın dörtte birini geçmez. İlk keşif ziyaretinin sonunda, tahmini değil gerçekçi bir bütçe aralığı veriyoruz. Aralık tutmayacaksa projeye başlamıyoruz.",
  },
  {
    question: "Yalnızca tasarım hizmeti alabilir miyim?",
    answer:
      "Evet. Uygulamayı kendi müteahhidinizle yapmak isterseniz, projeyi başka bir ekibin de eksiksiz uygulayabileceği detayda teslim ediyoruz: ölçekli paftalar, detaylar, tür bazında bitki listesi ve metraj. Bu durumda isteğe bağlı olarak saha kontrolü de sunuyoruz.",
  },
  {
    question: "Proje ne kadar sürer?",
    answer:
      "Tasarım aşaması 4–6 hafta, uygulama alan büyüklüğüne göre 6–14 haftadır. Süreyi en çok etkileyen şey mevsimdir: dikim için en uygun dönem sonbahar ve erken ilkbahardır. Yaz ortasında teslim edilen bahçelerde ilk sezon bitki stresi daha yüksek olur, bunu baştan söyleriz.",
  },
  {
    question: "Bitkiler için garanti veriyor musunuz?",
    answer:
      "Uyguladığımız bahçelerde bitkiler iki yıl garantilidir. Garanti, bakım talimatlarına uyulması koşuluyla geçerlidir; bu yüzden teslimde yazılı sulama ve bakım takvimi bırakıyoruz. Bakım sözleşmesi olan projelerde takip bize ait olduğu için bu koşul kendiliğinden sağlanır.",
  },
  {
    question: "Mevcut bahçemi tamamen değiştirmek zorunda mıyım?",
    answer:
      "Hayır ve çoğu zaman gerekmez. Olgun ağaçlar bir bahçenin en değerli ve satın alınamaz varlığıdır; mümkün olduğunca koruruz. Sıklıkla yalnızca kurgu, sirkülasyon ve alt kat bitkilendirmesi değişir.",
  },
  {
    question: "Hangi bölgelerde çalışıyorsunuz?",
    answer:
      "Ağırlıklı olarak İstanbul ve yakın çevresinde çalışıyoruz. Şehir dışı projeleri, saha ziyaretlerinin sıklığını baştan planlayabildiğimiz ölçekten itibaren değerlendiriyoruz.",
  },
  {
    question: "Bahçemi siz yapmadınız; bakımını üstlenir misiniz?",
    answer:
      "Değerlendiriyoruz. Önce bir bakım keşfi yapıp bahçenin mevcut durumunu, sulama altyapısını ve bitki sağlığını çıkarıyoruz. Devralınabilir durumdaysa yıllık programı sunuyoruz; öncesinde bir onarım aşaması gerekiyorsa bunu ayrı olarak söylüyoruz.",
  },
];
