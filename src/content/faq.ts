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
      "Hatay genelinde çalışıyoruz: Antakya, Defne, İskenderun, Arsuz, Belen, Samandağ, Kırıkhan, Reyhanlı, Dörtyol, Payas, Erzin ve Altınözü. Her ilçenin toprağı ve iklimi farklı çözüm gerektirdiği için bölge bazlı çalışma notlarımızı ayrı sayfalarda paylaşıyoruz. İl dışı projeleri, saha ziyaretlerinin sıklığını baştan planlayabildiğimiz ölçekten itibaren değerlendiriyoruz.",
  },
  {
    question: "Hatay ikliminde hangi bitkiler tutunuyor?",
    answer:
      "Bölgenin doğal maki örtüsü bize hazır bir liste veriyor: defne, mersin, keçiboynuzu, sakız, zakkum, yabani zeytin ve kermes meşesi. Bunlar Hatay'ın sıcak yazına ve ılıman kışına zaten uyumludur, bu yüzden hem az su ister hem az bakım. Avlu geleneğinden gelen turunç, nar, yenidünya ve yasemin ise hem gölge hem koku sağlar. Bölgeye yabancı, yoğun su isteyen türleri baştan önermiyoruz.",
  },
  {
    question: "Denize yakın bahçelerde bitkiler neden kuruyor?",
    answer:
      "Sebep genellikle sulama eksikliği değil, tuzdur. İskenderun, Arsuz ve Samandağ kıyı hattında deniz rüzgârı tuz serpintisi taşır; tuz hem yaprağı yakar hem toprakta birikir. Çözüm iki adımlıdır: paleti tuza dayanıklı türlerden kurmak ve sulamada ara ara fazladan su vererek kök bölgesindeki tuzu yıkamak. Damlama sulamada tuz birikimi özellikle hızlıdır.",
  },
  {
    question: "Yeniden yapım sürecindeki site ve konutlarda çalışıyor musunuz?",
    answer:
      "Evet. Yeni teslim edilen konut ve sitelerin ortak alan peyzajı şu anda en çok çalıştığımız iş tiplerinden biri. Bu projelerde iki nokta öne çıkıyor: inşaat sırasında sıkışan zeminin açılması ve altyapının (drenaj, sulama) peyzajdan önce doğru kurulması. İkisi atlandığında bahçe ilk yıl iyi görünür, üçüncü yıl elden gider.",
  },
  {
    question: "Bahçemi siz yapmadınız; bakımını üstlenir misiniz?",
    answer:
      "Değerlendiriyoruz. Önce bir bakım keşfi yapıp bahçenin mevcut durumunu, sulama altyapısını ve bitki sağlığını çıkarıyoruz. Devralınabilir durumdaysa yıllık programı sunuyoruz; öncesinde bir onarım aşaması gerekiyorsa bunu ayrı olarak söylüyoruz.",
  },
];
