/* Hizmetler — her hizmetin kendi detay sayfası otomatik üretilir. */

export type Service = {
  slug: string;
  title: string;
  /** Kart ve listelerde görünen tek cümlelik özet. */
  summary: string;
  /** Detay sayfasının giriş paragrafı. */
  intro: string;
  /** Somut teslimatlar — BRAND.md §4: sıfat değil, madde konuş. */
  deliverables: string[];
  /** Tipik süre — belirsizlik premium algıyı düşürür. */
  duration: string;
  /** Bu hizmetin kime uygun olduğu. */
  suitedFor: string;
};

export const services: Service[] = [
  {
    slug: "peyzaj-tasarimi-ve-projelendirme",
    title: "Peyzaj Tasarımı ve Projelendirme",
    summary:
      "Araziyi ölçüp etüt ederek, uygulanabilir ve bütçesi önceden bilinen bir peyzaj projesi üretiriz.",
    intro:
      "Her bahçe bir arazi analiziyle başlar: eğim, güneşlenme, rüzgâr, toprak yapısı ve drenaj. Bu veriler olmadan çizilen bahçe, ilk kışı çıkaramaz. Tasarım aşamasında ortaya çıkardığımız belge seti, uygulamayı hangi ekip yaparsa yapsın aynı sonucu verecek netliktedir.",
    deliverables: [
      "Arazi etüdü ve mevcut durum rölövesi",
      "Konsept tasarım ve iki alternatif kurgu",
      "Ölçekli uygulama projesi (1/100 – 1/50)",
      "Bitkisel tasarım projesi ve tür bazında bitki listesi",
      "Sert zemin, aydınlatma ve sulama detay paftaları",
      "Metraj ve kalem bazında bütçe tablosu",
      "Üç boyutlu görselleştirme (3–5 kare)",
    ],
    duration: "4 – 6 hafta",
    suitedFor:
      "Yeni teslim alınmış villa bahçeleri, baştan kurgulanacak araziler ve uygulamayı kendi müteahhidiyle yapacak mal sahipleri.",
  },
  {
    slug: "bahce-uygulama-ve-peyzaj-insaati",
    title: "Bahçe Uygulaması ve Peyzaj İnşaatı",
    summary:
      "Projeyi çizen ekip sahada da bulunur. Kazıdan son bitkiye kadar tek sözleşme, tek sorumluluk.",
    intro:
      "Peyzajda en sık görülen sorun, tasarım ile uygulamanın farklı ellerde olmasıdır: çizimdeki kot tutmaz, bitki türü “benzeriyle” değiştirilir, drenaj atlanır. Uygulamayı da üstlendiğimiz projelerde tasarımcı sahadadır ve karar zinciri kısadır.",
    deliverables: [
      "Kazı, tesviye ve kot düzenlemesi",
      "Drenaj ve altyapı imalatları",
      "İstinat duvarı, merdiven ve sert zemin işleri",
      "Bitkisel toprak temini ve serimi",
      "Ağaç, çalı, çok yıllık bitki ve çim uygulaması",
      "Bahçe aydınlatması ve elektrik altyapısı",
      "Haftalık fotoğraflı ilerleme raporu",
    ],
    duration: "6 – 14 hafta (alan büyüklüğüne göre)",
    suitedFor:
      "Tasarım ve uygulamayı tek muhataptan yürütmek isteyen, işin sonunda yazılı garanti bekleyen mal sahipleri.",
  },
  {
    slug: "otomatik-sulama-sistemleri",
    title: "Otomatik Sulama Sistemleri",
    summary:
      "Bitki gruplarına göre bölgelenmiş, su tüketimini ölçülebilir biçimde düşüren sulama altyapısı.",
    intro:
      "Tek programla sulanan bahçede ya çim kurur ya çalılar çürür. Sulamayı bitki su ihtiyacına göre ayrı bölgelere böler, yağmur ve nem sensörüyle gereksiz sulamayı keseriz. Kurulum, bitkiler dikilmeden önce projelendirilir.",
    deliverables: [
      "Basınç ve debi hesabı",
      "Bitki grubuna göre bölge (zon) planlaması",
      "Çim alanlar için rotor ve sprey, bitki alanları için damlama hattı",
      "Akıllı kontrol ünitesi ve yağmur sensörü",
      "Kış hazırlığı için tahliye vanaları",
      "Kullanım eğitimi ve yazılı sulama takvimi",
    ],
    duration: "1 – 2 hafta",
    suitedFor:
      "Yeni kurulan bahçeler ve sulama gideri ile bitki kaybı yüksek olan mevcut bahçeler.",
  },
  {
    slug: "cati-ve-teras-bahceleri",
    title: "Çatı ve Teras Bahçeleri",
    summary:
      "Statik yük, yalıtım ve rüzgâr hesabıyla kurulan, binaya zarar vermeyen üst kot bahçeleri.",
    intro:
      "Çatı bahçesi bir peyzaj işinden önce bir yapı işidir. Taşıyıcı yük kapasitesi ve su yalıtımı doğrulanmadan tek bir saksı bile yerleştirilmez. Hafif harç substrat ve drenaj katmanı kullanarak toprak yükünü düşürür, bitkileri rüzgâr direncine göre seçeriz.",
    deliverables: [
      "Mevcut yalıtım ve taşıyıcı yük değerlendirmesi",
      "Drenaj, filtre ve kök tutucu katman sistemi",
      "Hafifletilmiş yetiştirme ortamı (substrat)",
      "Rüzgâra dayanıklı bitki paleti",
      "Ahşap deck, pergola ve oturma birimleri",
      "Damlama sulama ve gizli aydınlatma",
    ],
    duration: "3 – 8 hafta",
    suitedFor:
      "Çatı katı daireler, teraslı konutlar, ofis ve otel üst kotları.",
  },
  {
    slug: "havuz-cevresi-ve-su-ogeleri",
    title: "Havuz Çevresi ve Su Öğeleri",
    summary:
      "Havuzu bahçenin ortasına yapıştırılmış bir kutu olmaktan çıkarıp peyzajın parçası hâline getiririz.",
    intro:
      "Havuz çevresi, bahçenin en çok kullanılan ama en çok hata yapılan bölümüdür: kayan zemin, yansıma yapan yanlış taş rengi, kloru taşıyan drenaj. Malzemeyi ıslakken tutuş değerine, bitkiyi ise klorlu suya dayanıklılığına göre seçeriz.",
    deliverables: [
      "Havuz kenarı taş ve kaplama seçimi (ıslak tutuş sınıfı ile)",
      "Islak zemin drenajı ve eğim çözümü",
      "Gölgeleme, pergola ve güneşlenme terası",
      "Klor ve tuza dayanıklı bitki paleti",
      "Süs havuzu, şelale ve ayna havuz uygulamaları",
      "Su altı ve çevre aydınlatması",
    ],
    duration: "4 – 10 hafta",
    suitedFor:
      "Havuzu olan veya havuz yaptıracak villa sahipleri, butik otel ve tesisler.",
  },
  {
    slug: "bakim-sozlesmeleri",
    title: "Yıllık Bakım Sözleşmeleri",
    summary:
      "Bahçeyi teslim ettiğimiz gün değil, üçüncü yılında da iyi görünmesini sağlayan düzenli bakım programı.",
    intro:
      "Peyzajın diğer yapı işlerinden farkı canlı olmasıdır: bir bahçe teslim günü en zayıf hâlindedir. Doğru budama, gübreleme ve mevsimlik müdahale ile üçüncü yılında olgunlaşır; bakımsız bırakıldığında ise iki yılda tanınmaz hâle gelir.",
    deliverables: [
      "Yıllık bakım takvimi ve ziyaret planı",
      "Budama, şekillendirme ve yenileme",
      "Toprak analizi ve programlı gübreleme",
      "Hastalık ve zararlı takibi",
      "Sulama sisteminin sezon açılış ve kapanışı",
      "Mevsimlik bitki değişimi",
      "Her ziyaret sonrası fotoğraflı durum raporu",
    ],
    duration: "12 aylık sözleşme, yılda 8 – 24 ziyaret",
    suitedFor:
      "Uyguladığımız bahçeler ve devralmayı kabul ettiğimiz mevcut bahçeler.",
  },
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);
