/* ------------------------------------------------------------------
   HİZMET BÖLGELERİ — Hatay ilçeleri

   Yerel SEO'nun en yüksek getirili yapısı ilçe sayfalarıdır; ama bu
   yalnızca sayfalar GERÇEKTEN farklıysa işe yarar. Aynı metnin ilçe
   adı değiştirilerek çoğaltılması ("ince içerik") Google tarafından
   değersiz sayılır ve tüm siteyi aşağı çeker.

   Bu yüzden her ilçe kendi teknik gerçeğiyle yazıldı: Amik ovasının
   ağır killi toprağı ile Samandağ'ın kumlu kıyı toprağı aynı bahçeyi
   kaldırmaz; İskenderun'un tuz serpintisi ile Belen'in rüzgâr koridoru
   farklı bitki paletleri gerektirir. Metinler bu farkları anlatır.

   ⚠️ Bilgiler bölgenin genel coğrafi ve iklim özelliklerine dayanır;
   her parselin kendi toprak analizi ve etüdü yapılır.
   ------------------------------------------------------------------ */

export type Region = {
  slug: string;
  /** İlçe adı — sayfa başlıklarında ve bağlantılarda kullanılır. */
  name: string;
  /** Sayfanın h1'i. */
  title: string;
  /** Arama sonucunda görünen açıklama. */
  metaDescription: string;
  /** Giriş paragrafı. */
  intro: string;
  /** Bölgenin peyzajı belirleyen üç somut koşulu. */
  conditions: { label: string; detail: string }[];
  /** Bölgede en sık karşılaşılan iş tipleri. */
  typicalWork: string[];
  /** Bölge koşullarında tutunan türler. */
  plants: string[];
  /** Bölgeye özgü, işe yarar tek bir teknik uyarı. */
  note: string;
};

export const regions: Region[] = [
  {
    slug: "antakya",
    name: "Antakya",
    title: "Antakya Peyzaj ve Bahçe Düzenleme",
    metaDescription:
      "Antakya'da villa bahçesi tasarımı, site ortak alanı ve avlu peyzajı. Amik ovasının killi toprağına ve Asi kıyısı taban suyuna göre drenaj çözümleriyle.",
    intro:
      "Antakya bahçelerinde belirleyici olan iki şey vardır: Amik ovasının ağır killi toprağı ve Asi çevresinde yükselen taban suyu. Bu ikisi hesaba katılmadan yapılan dikimlerde bitkiler ilk kışı kök çürüklüğüyle karşılar. Şehrin avlu bahçesi geleneği ise bize hazır bir dil sunar — gölge, su sesi ve turunç kokusu üzerine kurulu bir bahçe fikri.",
    conditions: [
      {
        label: "Toprak",
        detail:
          "Amik ovası alüvyonu ağır ve killidir; suyu geç geçirir. Bitkisel toprak takviyesi ve drenaj hattı çoğu projede ilk kalemdir.",
      },
      {
        label: "Taban suyu",
        detail:
          "Asi'ye yakın parsellerde taban suyu yüksektir. Derin köklü türler yerine yüzlek köklü seçim ve yükseltilmiş dikim yatağı tercih edilir.",
      },
      {
        label: "İklim",
        detail:
          "Yazlar sıcak ve uzun, kışlar ılıman ve yağışlıdır. Gölge, bahçenin süsü değil kullanılabilirlik şartıdır.",
      },
    ],
    typicalWork: [
      "Yeniden yapım sürecindeki konut ve sitelerin ortak alan peyzajı",
      "Avlu ve iç bahçe düzenlemeleri",
      "Villa bahçesi tasarımı ve uygulaması",
      "Drenaj onarımı ve toprak ıslahı",
    ],
    plants: [
      "Citrus aurantium (turunç)",
      "Laurus nobilis (defne)",
      "Punica granatum (nar)",
      "Jasminum grandiflorum (yasemin)",
      "Myrtus communis (mersin)",
    ],
    note:
      "Killi toprakta dikim çukuru, saksı çapının en az iki katı genişletilmeli ve dibe drenaj malzemesi konmalıdır. Aksi hâlde çukur, suyu tutan bir kova gibi çalışır.",
  },
  {
    slug: "defne",
    name: "Defne",
    title: "Defne Peyzaj ve Villa Bahçesi Düzenlemesi",
    metaDescription:
      "Defne'de eğimli arazi peyzajı, istinat duvarı ve teraslama. Amanos etekleri parsellerinde kot çözümü ve villa bahçesi uygulaması.",
    intro:
      "Defne'nin yeni yerleşim alanlarının büyük kısmı Amanos eteklerinde, eğimli parseller üzerinde kuruludur. Buradaki asıl mesele bitki seçimi değil, kot yönetimidir: eğim çözülmeden bahçenin kullanılabilir alanı ortaya çıkmaz. Doğru teraslanmış bir arazi, kullanılabilir bahçe alanını birkaç katına çıkarır.",
    conditions: [
      {
        label: "Eğim",
        detail:
          "Parsellerin çoğunda belirgin kot farkı vardır. İstinat, teraslama ve merdiven kurgusu projenin bütçesindeki en büyük kalemdir.",
      },
      {
        label: "Yüzey suyu",
        detail:
          "Eğimli arazide yağmur suyu yapıya doğru yönelir. Duvar arkası drenajı ve yüzey suyu toplama hattı zorunludur.",
      },
      {
        label: "Toprak derinliği",
        detail:
          "Yamaç parsellerde toprak sığ, ana kaya yakındır. Ağaç dikimi için yerinde toprak takviyesi gerekir.",
      },
    ],
    typicalWork: [
      "Eğimli arazi teraslama ve istinat duvarı",
      "Villa bahçesi tasarımı ve anahtar teslim uygulama",
      "Havuz çevresi ve manzara terası",
      "Yüzey suyu ve drenaj çözümleri",
    ],
    plants: [
      "Olea europaea (zeytin)",
      "Ceratonia siliqua (keçiboynuzu)",
      "Nerium oleander (zakkum)",
      "Rosmarinus officinalis (biberiye)",
      "Pistacia lentiscus (sakız)",
    ],
    note:
      "Eğimli arazide kuru örgü taş duvar, betonarmeye göre hem suyu geçirir hem de bölgenin diline daha yakın durur — ancak yüksekliği 1,5 metreyi aşan duvarlarda statik hesap şarttır.",
  },
  {
    slug: "iskenderun",
    name: "İskenderun",
    title: "İskenderun Peyzaj ve Bahçe Düzenleme",
    metaDescription:
      "İskenderun'da tuz serpintisine ve deniz rüzgârına dayanıklı peyzaj tasarımı. Kıyı bahçelerinde bitki seçimi, korozyon ve gölgeleme çözümleri.",
    intro:
      "İskenderun'da bahçeyi zorlayan şey sıcaklık değil, tuzdur. Denizden gelen serpinti yaprakları yakar, toprakta birikir ve tuza duyarlı türleri birkaç sezonda tüketir. Kıyıya yakın her projede bitki paleti bu gerçeğe göre kurulur; süs bitkisi listesi değil, dayanıklılık listesi yapılır.",
    conditions: [
      {
        label: "Tuz serpintisi",
        detail:
          "Deniz rüzgârı tuzu bahçeye taşır. Tuza duyarlı türler kıyı hattında tutunamaz; palet dayanıklı türlerden kurulur.",
      },
      {
        label: "Nem ve korozyon",
        detail:
          "Yüksek nem, metal donatıda korozyonu hızlandırır. Pergola ve aydınlatma bağlantılarında paslanmaz veya alüminyum tercih edilir.",
      },
      {
        label: "Rüzgâr",
        detail:
          "Sürekli deniz rüzgârı genç ağaçların kök tutmasını zorlaştırır. İlk iki yıl destek sistemi bırakılır.",
      },
    ],
    typicalWork: [
      "Kıyı bahçelerinde tuza dayanıklı bitkilendirme",
      "Site ve apartman ortak alan peyzajı",
      "Teras ve çatı bahçesi",
      "Rüzgâr kıran ve gölgeleme kurguları",
    ],
    plants: [
      "Nerium oleander (zakkum)",
      "Ceratonia siliqua (keçiboynuzu)",
      "Myrtus communis (mersin)",
      "Washingtonia robusta (palmiye)",
      "Tamarix (ılgın)",
    ],
    note:
      "Kıyı bahçelerinde sulama suyunu tuz yıkaması için ara ara fazladan vermek gerekir; damlama sulamada tuz kök bölgesinde birikme eğilimindedir.",
  },
  {
    slug: "arsuz",
    name: "Arsuz",
    title: "Arsuz Peyzaj ve Yazlık Bahçe Düzenlemesi",
    metaDescription:
      "Arsuz'da yazlık ve villa bahçesi peyzajı. Deniz cephesi parsellerde gölgeleme, ıslak zemin güvenliği ve tuza dayanıklı bitkilendirme.",
    intro:
      "Arsuz bahçeleri yılın belirli aylarında yoğun, geri kalanında boş kullanılır. Bu, tasarımı doğrudan etkiler: bahçe hem sezonda kalabalığı taşıyacak kadar dayanıklı, hem de sahibi yokken kendi başına ayakta kalacak kadar az bakım isteyen olmalıdır. Deniz cephesi parsellerde buna tuz ve ıslak zemin güvenliği eklenir.",
    conditions: [
      {
        label: "Kullanım deseni",
        detail:
          "Yoğun sezon ve uzun boş dönem. Otomatik sulama ve düşük bakım isteyen palet, tercih değil zorunluluktur.",
      },
      {
        label: "Deniz etkisi",
        detail:
          "Tuz ve kum, kıyıya yakın parsellerde toprağı ve bitkiyi zorlar. Rüzgâr kıran bitki bandı ilk savunma hattıdır.",
      },
      {
        label: "Islak zemin",
        detail:
          "Havuz ve deniz arasındaki geçişlerde zemin sürekli ıslaktır. Kaplama, ıslak tutuş değerine göre seçilir.",
      },
    ],
    typicalWork: [
      "Yazlık ve villa bahçesi tasarımı",
      "Havuz çevresi düzenlemesi ve gölgeleme",
      "Otomatik sulama sistemi kurulumu",
      "Sezon açılış ve kapanış bakımı",
    ],
    plants: [
      "Bougainvillea (begonvil)",
      "Nerium oleander (zakkum)",
      "Olea europaea (zeytin)",
      "Lantana camara",
      "Pittosporum tobira",
    ],
    note:
      "Sahibi olmadığı dönemde bahçeyi ayakta tutan şey sulama otomasyonu değil, doğru bitki seçimidir. Otomasyon arızalanır; kuraklığa dayanıklı bitki beklemeyi bilir.",
  },
  {
    slug: "belen",
    name: "Belen",
    title: "Belen Peyzaj ve Rüzgârlı Arazi Bahçe Düzenlemesi",
    metaDescription:
      "Belen'de rüzgâra dayanıklı peyzaj tasarımı. Belen Geçidi rüzgâr koridorunda bitki seçimi, rüzgâr kıran ve kök sabitleme çözümleri.",
    intro:
      "Belen, Hatay'ın en rüzgârlı yerleşimlerinden biridir; geçit boyunca esen sürekli rüzgâr, bahçeyi tasarlarken ilk hesaba katılacak veridir. Rüzgârı duvarla kesmeye çalışmak işe yaramaz — arkasında türbülans yaratır ve bitkiye daha çok zarar verir. Doğru yaklaşım rüzgârı kesmek değil, geçirgen katmanlarla yavaşlatmaktır.",
    conditions: [
      {
        label: "Rüzgâr",
        detail:
          "Geçit boyunca sürekli ve güçlü rüzgâr. Yüksek taçlı, kırılgan dallı türler burada tutunamaz.",
      },
      {
        label: "Rakım ve sıcaklık",
        detail:
          "Kıyıya göre daha serin ve gece sıcaklıkları daha düşüktür. Tam tropik türler risklidir.",
      },
      {
        label: "Kök tutma",
        detail:
          "Rüzgâr, yeni dikilen ağacın kökünü sürekli oynatır ve tutmasını engeller. Destek ve gövde koruması ilk iki yıl kalır.",
      },
    ],
    typicalWork: [
      "Rüzgâr kıran bitki bandı ve geçirgen panel kurguları",
      "Villa ve müstakil konut bahçesi",
      "Manzara terası düzenlemesi",
      "Mevcut bahçelerde rüzgâr hasarı onarımı",
    ],
    plants: [
      "Cupressus sempervirens (servi)",
      "Quercus coccifera (kermes meşesi)",
      "Pistacia lentiscus (sakız)",
      "Ceratonia siliqua (keçiboynuzu)",
      "Elaeagnus (iğde)",
    ],
    note:
      "Rüzgâr kıranın en etkili biçimi, yaklaşık yarısı boşluk bırakan geçirgen bir yapıdır. Tam sağır bir duvar, rüzgârı üstünden aşırtıp arkasında daha sert bir girdap oluşturur.",
  },
  {
    slug: "samandag",
    name: "Samandağ",
    title: "Samandağ Peyzaj ve Kıyı Bahçesi Düzenlemesi",
    metaDescription:
      "Samandağ'da kumlu kıyı toprağına uygun peyzaj tasarımı. Su tutma, organik madde takviyesi ve Musa Dağı etekleri bahçeleri.",
    intro:
      "Samandağ'da toprak, ilçenin kıyı ve dağ eteği olmak üzere iki yüzü arasında belirgin biçimde değişir. Kıyıya yakın kumlu topraklar suyu neredeyse hiç tutmaz; sulama ne kadar artırılırsa artırılsın, su kök bölgesinde kalmadan iner. Çözüm daha fazla su değil, toprağın su tutma kapasitesini yükseltmektir.",
    conditions: [
      {
        label: "Kumlu toprak",
        detail:
          "Kıyı kuşağında toprak hızlı drene olur ve besin tutmaz. Organik madde ve toprak ıslahı dikimden önce gelir.",
      },
      {
        label: "Su tutma",
        detail:
          "Sık ve az sulama, seyrek ve bol sulamadan daha etkilidir. Malçlama buharlaşmayı belirgin biçimde düşürür.",
      },
      {
        label: "Dağ eteği parseller",
        detail:
          "Musa Dağı eteklerinde eğim ve sığ toprak devreye girer; kıyı çözümleri burada geçerli değildir.",
      },
    ],
    typicalWork: [
      "Toprak ıslahı ve bitkisel toprak takviyesi",
      "Kıyı bahçelerinde bitkilendirme",
      "Malçlama ve su tasarruflu sulama kurgusu",
      "Bahçe bakım sözleşmeleri",
    ],
    plants: [
      "Tamarix (ılgın)",
      "Nerium oleander (zakkum)",
      "Ceratonia siliqua (keçiboynuzu)",
      "Pistacia lentiscus (sakız)",
      "Agave americana",
    ],
    note:
      "Kumlu toprakta 5–7 santimlik bir malç tabakası, sulama ihtiyacını sulama sistemini yenilemekten daha ucuza ve daha çok düşürür.",
  },
  {
    slug: "kirikhan",
    name: "Kırıkhan",
    title: "Kırıkhan Peyzaj ve Bahçe Düzenleme",
    metaDescription:
      "Kırıkhan'da geniş parsel peyzajı ve gölge kurgusu. Amik ovası toprağına uygun bitkilendirme, sulama ve bakım hizmetleri.",
    intro:
      "Kırıkhan bahçeleri genellikle geniştir ve yaz sıcakları uzundur. Bu iki şey birlikte tek bir sonuca çıkar: gölge olmadan bahçenin büyük kısmı yılın en uzun döneminde kullanılamaz. Bu yüzden burada tasarım, çiçek seçiminden önce gölge kurgusuyla başlar.",
    conditions: [
      {
        label: "Yaz sıcağı",
        detail:
          "Uzun ve yüksek sıcaklıklar. Gölge ağacı yerleşimi, bahçenin kullanım saatlerini doğrudan belirler.",
      },
      {
        label: "Ova toprağı",
        detail:
          "Amik ovası toprağı verimli ama ağırdır. Drenaj ve havalandırma, verimden önce gelir.",
      },
      {
        label: "Parsel ölçeği",
        detail:
          "Geniş parsellerde sulama maliyeti hızla büyür. Bölgeleme ve damlama, bütçeyi belirleyen karardır.",
      },
    ],
    typicalWork: [
      "Geniş parsel bahçe tasarımı ve gölge kurgusu",
      "Otomatik sulama sistemi ve bölgeleme",
      "Meyve ağacı ve süs bitkisi entegrasyonu",
      "Yıllık bakım sözleşmeleri",
    ],
    plants: [
      "Morus alba (dut)",
      "Celtis australis (çitlembik)",
      "Olea europaea (zeytin)",
      "Punica granatum (nar)",
      "Laurus nobilis (defne)",
    ],
    note:
      "Geniş bahçelerde tüm alanı çim yapmak, hem su hem bakım açısından en pahalı seçimdir. Çimi kullanılan bölgeyle sınırlayıp gerisini bitki yatağına çevirmek yıllık gideri belirgin biçimde düşürür.",
  },
  {
    slug: "reyhanli",
    name: "Reyhanlı",
    title: "Reyhanlı Peyzaj ve Kurağa Dayanıklı Bahçe Düzenlemesi",
    metaDescription:
      "Reyhanlı'da kurağa dayanıklı peyzaj tasarımı. Sıcak ve kurak ova koşullarında bitki seçimi, sulama verimliliği ve gölge çözümleri.",
    intro:
      "Reyhanlı, bölgenin en sıcak ve en kurak kuşağındadır. Burada su, bahçenin en pahalı girdisidir ve tasarımın merkezine su tüketimi oturur. İyi kurgulanmış bir Reyhanlı bahçesi, komşusundan daha yeşil değil; aynı yeşillikte ama belirgin biçimde daha az su tüketen bahçedir.",
    conditions: [
      {
        label: "Kuraklık",
        detail:
          "Uzun kurak dönem ve yüksek buharlaşma. Kuraklığa dayanıklı palet, su faturasını doğrudan belirler.",
      },
      {
        label: "Sıcaklık",
        detail:
          "Yaz sıcaklıkları bitki üzerinde sürekli stres yaratır. Öğleden sonra gölgesi olmayan alanlarda tür seçimi daralır.",
      },
      {
        label: "Sulama verimi",
        detail:
          "Yüzey sulamada suyun büyük kısmı buharlaşır. Damlama ve malçlama, tasarrufun tamamını sağlayan iki karardır.",
      },
    ],
    typicalWork: [
      "Kurağa dayanıklı (xeriscape) bahçe tasarımı",
      "Damlama sulama ve malçlama uygulaması",
      "Gölge ve pergola kurguları",
      "Mevcut bahçelerde su tüketimi düşürme çalışması",
    ],
    plants: [
      "Olea europaea (zeytin)",
      "Ceratonia siliqua (keçiboynuzu)",
      "Lavandula (lavanta)",
      "Rosmarinus officinalis (biberiye)",
      "Nerium oleander (zakkum)",
    ],
    note:
      "Kurak bölgede en büyük su tasarrufu sistemden değil, palet kararından gelir: çim alanını yarıya indirmek, sulama sistemini yenilemenin sağladığı tasarrufun kat kat üstündedir.",
  },
  {
    slug: "dortyol-payas-erzin",
    name: "Dörtyol, Payas ve Erzin",
    title: "Dörtyol, Payas ve Erzin Peyzaj Düzenlemesi",
    metaDescription:
      "Dörtyol, Payas ve Erzin'de narenciye kuşağı bahçe peyzajı. Taban suyu, drenaj ve meyve ağacıyla bütünleşen bahçe tasarımı.",
    intro:
      "Bu üç ilçe, bölgenin narenciye kuşağını oluşturur. Buradaki bahçelerin çoğunda zaten portakal, mandalina ya da limon vardır ve mesele sıfırdan bahçe kurmak değil, mevcut meyve ağaçlarını bir tasarımın parçası hâline getirmektir. Kıyı ovasının yüksek taban suyu ise altyapıyı belirleyen ikinci etkendir.",
    conditions: [
      {
        label: "Taban suyu",
        detail:
          "Kıyı ovasında taban suyu yüksektir. Yükseltilmiş dikim yatağı ve drenaj hattı çoğu parselde gerekir.",
      },
      {
        label: "Mevcut narenciye",
        detail:
          "Var olan meyve ağaçları bahçenin en değerli varlığıdır; kesilmek yerine kurgunun omurgası yapılır.",
      },
      {
        label: "Nem",
        detail:
          "Yüksek nem mantari hastalıkları artırır. Bitkiler arası hava sirkülasyonu bırakılarak dikilir.",
      },
    ],
    typicalWork: [
      "Mevcut narenciye bahçelerinin peyzaja dönüştürülmesi",
      "Drenaj ve yükseltilmiş dikim yatağı uygulaması",
      "Villa ve müstakil konut bahçesi",
      "Budama ve bitki sağlığı bakımı",
    ],
    plants: [
      "Citrus sinensis (portakal)",
      "Citrus limon (limon)",
      "Eriobotrya japonica (yenidünya)",
      "Punica granatum (nar)",
      "Laurus nobilis (defne)",
    ],
    note:
      "Narenciye ağacının gövdesine kadar toprak yığmak, bölgede en sık görülen hatadır: gövde boğazı nemde kalır ve ağaç yıllar içinde çürür. Kök boğazı her zaman açık bırakılır.",
  },
];

export const getRegion = (slug: string) =>
  regions.find((region) => region.slug === slug);
