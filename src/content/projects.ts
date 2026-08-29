import type { SceneVariant } from "@/components/ui/garden-scene";
import { previews } from "@/content/media";

/* ------------------------------------------------------------------
   PROJELER — Vaka çalışması yapısı

   ⚠️ ÖRNEK VERİ: Aşağıdaki projeler gerçek değildir; yapıyı ve metin
   tonunu göstermek için yazılmıştır. Gerçek projelerle değiştirin.

   BRAND.md §3: Rakiplerin çoğu galeri yayınlar. Biz vaka çalışması
   yayınlarız — sorun → çözüm → malzeme → sonuç. Premium alıcıyı ikna
   eden şey fotoğraf değil, fotoğrafın arkasındaki düşüncedir.
   ------------------------------------------------------------------ */

export type ProjectCategory =
  | "Villa Bahçesi"
  | "Çatı & Teras"
  | "Site & Ortak Alan"
  | "Havuz & Su"
  | "Avlu & Küçük Bahçe";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: number;
  /** Proje künyesi — somut veriler premium algının temelidir. */
  facts: { label: string; value: string }[];
  summary: string;
  /** Vaka çalışmasının üç bölümü. */
  challenge: string;
  solution: string;
  outcome: string;
  materials: string[];
  plants: string[];
  image: string;
  imageAlt: string;
  /** Görsel hiç yüklenemezse çizilecek illüstrasyon. */
  scene: SceneVariant;
  /** Geçici yapay zekâ önizlemesi — yerel dosya gelince devre dışı kalır. */
  preview: { full: string; small: string };
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "yamac-villa-bahcesi",
    title: "Yamaç Villa Bahçesi",
    category: "Villa Bahçesi",
    location: "Defne, Hatay",
    year: 2024,
    facts: [
      { label: "Alan", value: "1.850 m²" },
      { label: "Süre", value: "18 hafta" },
      { label: "Kapsam", value: "Tasarım + Uygulama + Bakım" },
      { label: "Kot farkı", value: "6,4 m" },
    ],
    summary:
      "Amanos eteklerinde 1.850 m²'lik eğimli arazi, üç kullanılabilir terasa bölünerek yaşanabilir bir bahçeye dönüştürüldü.",
    challenge:
      "Arazinin uçtan uca 6,4 metre kot farkı vardı ve yüzey suyu her yağmurda evin bodrum duvarına yöneliyordu. Mevcut çim alan eğim nedeniyle kullanılamıyor, mal sahibi bahçenin yalnızca eve en yakın 40 m²'lik bölümünü kullanabiliyordu.",
    solution:
      "Araziyi kuru örgü andezit istinat duvarlarıyla üç terasa böldük: evin kotunda yemek ve oturma terası, orta kotta düz çim alan, alt kotta gölge bahçesi. Duvar arkalarına drenaj hattı ve filtre kumu yerleştirerek yüzey suyunu binadan uzaklaştırdık. Teraslar arasında 1,2 metre genişliğinde tek kollu taş merdiven kullanarak bahçeyi bölmek yerine birbirine bağladık.",
    outcome:
      "Kullanılabilir bahçe alanı 40 m²'den 610 m²'ye çıktı. İki kış boyunca bodrum duvarında nem ölçümü yapıldı; su yükü gözlenmedi. Proje 2024'ten bu yana yıllık bakım sözleşmesiyle takip ediliyor.",
    materials: [
      "Kuru örgü andezit istinat duvarı",
      "Patinatolu bazalt basamak",
      "Su geçirgen mıcır yürüyüş yolu",
      "Korten çelik bordür",
      "Gizli LED basamak aydınlatması",
    ],
    plants: [
      "Olea europaea (zeytin, çok gövdeli)",
      "Ceratonia siliqua (keçiboynuzu)",
      "Pistacia lentiscus (sakız)",
      "Rosmarinus officinalis 'Prostratus'",
      "Lavandula angustifolia",
    ],
    image: "/images/proje-yamac-villa.jpg",
    scene: "terrace",
    preview: previews.yamacVilla,
    imageAlt:
      "Kuru örgü taş istinat duvarlarıyla üç terasa bölünmüş, zeytin ve lavanta dikili eğimli villa bahçesi",
    featured: true,
  },
  {
    slug: "cati-terasi-donusumu",
    title: "Çatı Terası Dönüşümü",
    category: "Çatı & Teras",
    location: "Antakya, Hatay",
    year: 2025,
    facts: [
      { label: "Alan", value: "140 m²" },
      { label: "Süre", value: "7 hafta" },
      { label: "Kapsam", value: "Tasarım + Uygulama" },
      { label: "Yük sınırı", value: "180 kg/m²" },
    ],
    summary:
      "Yalıtımı riske atmadan, 180 kg/m² yük sınırı içinde kalan 140 m²'lik çatı bahçesi.",
    challenge:
      "Bina yönetimi çatı yalıtımının delinmemesi şartını koymuştu ve statik rapor 180 kg/m² doygun yük sınırı veriyordu. Terasın kuzeybatı cephesi sürekli rüzgâr alıyor, önceki denemede dikilen bitkiler iki sezonda kurumuştu.",
    solution:
      "Hiçbir noktada yalıtımı delmeyen, ağırlık dengeli serbest oturmalı sistem kurduk. Standart bahçe toprağı yerine pomza esaslı hafif substrat kullanarak doygun yükü 96 kg/m²'de tuttuk. Rüzgâr alan cepheye, dikey kafes yerine geçirgen ahşap panel ve rüzgâra dayanıklı süs otu bandı yerleştirerek rüzgârı kesmek yerine yavaşlattık.",
    outcome:
      "Doygun yük, izin verilen sınırın %53 altında kaldı. İlk kışta bitki kaybı üç adetle sınırlı oldu ve garanti kapsamında yenilendi. Teras üç mevsim kullanılıyor.",
    materials: [
      "Isıl işlem görmüş çam deck",
      "Pomza esaslı hafif substrat",
      "Drenaj ve kök tutucu membran katmanı",
      "Alüminyum gövdeli hafif saksı üniteleri",
      "Damlama sulama ve akıllı kontrol ünitesi",
    ],
    plants: [
      "Pennisetum alopecuroides",
      "Myrtus communis (mersin)",
      "Punica granatum 'Nana' (bodur nar)",
      "Perovskia atriplicifolia",
      "Sedum türleri",
    ],
    image: "/images/proje-cati-terasi.jpg",
    scene: "rooftop",
    preview: previews.catiTerasi,
    imageAlt:
      "Ahşap deck, büyük saksılar ve süs otlarıyla düzenlenmiş, akşam aydınlatmalı çatı terası bahçesi",
    featured: true,
  },
  {
    slug: "havuz-cevresi-aksam-peyzaji",
    title: "Havuz Çevresi ve Akşam Peyzajı",
    category: "Havuz & Su",
    location: "Arsuz, Hatay",
    year: 2024,
    facts: [
      { label: "Alan", value: "780 m²" },
      { label: "Süre", value: "11 hafta" },
      { label: "Kapsam", value: "Tasarım + Uygulama" },
      { label: "Aydınlatma", value: "34 armatür, 3 senaryo" },
    ],
    summary:
      "Bahçenin ortasına oturtulmuş havuz, çevresi yeniden kurgulanarak peyzajın parçası hâline getirildi.",
    challenge:
      "Havuz, bahçeden bağımsız biçimde yapılmış; çevresindeki açık renk seramik kaplama gündüz gözü alacak kadar yansıtıyor, ıslanınca kayganlaşıyordu. Bahçe gün batımından sonra tamamen kullanılamıyordu.",
    solution:
      "Kaplamayı ıslak tutuş sınıfı yüksek, koyu tonlu doğal taşla değiştirdik ve havuz kenarına 40 cm'lik ızgaralı drenaj kanalı ekledik. Kıyıya yakın konumu nedeniyle bitki paletini tuz serpintisine dayanıklı türlerden kurduk. Aydınlatmayı üç senaryoya böldük: yüzme, akşam yemeği ve gece geçiş.",
    outcome:
      "Islak zeminde kayma şikâyeti ortadan kalktı. Bahçe kullanımı akşam saatlerine yayıldı; mal sahibi teslimden sonra yıllık bakım sözleşmesine geçti.",
    materials: [
      "Kumlanmış koyu bazalt havuz kenarı",
      "Izgaralı lineer drenaj kanalı",
      "Isıl işlem görmüş ahşap güneşlenme terası",
      "Paslanmaz gövdeli su altı armatürleri",
      "DMX kontrollü bahçe aydınlatması",
    ],
    plants: [
      "Cupressus sempervirens 'Stricta'",
      "Nerium oleander (zakkum, beyaz)",
      "Bougainvillea glabra (begonvil)",
      "Pittosporum tobira",
      "Trachelospermum jasminoides (yasemin)",
    ],
    image: "/images/proje-havuz-cevresi.jpg",
    scene: "pool",
    preview: previews.havuz,
    imageAlt:
      "Koyu doğal taş kaplamalı havuz kenarı, serviler ve akşam aydınlatmasıyla villa bahçesi",
    featured: true,
  },
  {
    slug: "site-ortak-alan-yenilemesi",
    title: "Site Ortak Alan Yenilemesi",
    category: "Site & Ortak Alan",
    location: "İskenderun, Hatay",
    year: 2023,
    facts: [
      { label: "Alan", value: "4.200 m²" },
      { label: "Süre", value: "16 hafta" },
      { label: "Kapsam", value: "Tasarım + Uygulama + Bakım" },
      { label: "Su tasarrufu", value: "%38" },
    ],
    summary:
      "18 yıllık sitenin ortak alanı, sakinler taşınmadan ve etaplar hâlinde yenilendi.",
    challenge:
      "Site 18 yıllıktı; çim alanlar gölgede tutunamıyor, sulama gideri her yıl artıyordu. Yönetim, sakinlerin günlük kullanımını kesintiye uğratmadan yenileme istiyordu.",
    solution:
      "Alanı dört etaba böldük ve her etapta yürüyüş aksını açık tuttuk. Ağaç altındaki tutunamayan çimi, gölgeye dayanıklı yer örtücü ve süs otu kombinasyonuyla değiştirdik. Sulamayı tek programdan altı bölgeye çıkardık ve yağmur sensörü ekledik.",
    outcome:
      "Yıllık su tüketimi %38 azaldı. Çim yenileme kalemi bakım bütçesinden tamamen çıktı. Site üç yıldır bakım sözleşmesiyle takip ediliyor.",
    materials: [
      "Su geçirgen granit küp taş yürüyüş yolu",
      "Masif iroko oturma birimleri",
      "Altı bölgeli otomatik sulama sistemi",
      "Yağmur ve nem sensörü",
      "Bordür altı gizli drenaj",
    ],
    plants: [
      "Liriope muscari",
      "Myrtus communis (mersin)",
      "Nerium oleander (zakkum)",
      "Pittosporum tobira",
      "Ceratonia siliqua (keçiboynuzu, mevcut, korundu)",
    ],
    image: "/images/proje-site-ortak-alan.jpg",
    scene: "grove",
    preview: previews.siteOrtakAlan,
    imageAlt:
      "Geniş taş yürüyüş yolu, olgun gölge ağaçları ve oturma alanlarıyla site ortak yeşil alanı",
    featured: false,
  },
  {
    slug: "ic-avlu-su-bahcesi",
    title: "İç Avlu Su Bahçesi",
    category: "Avlu & Küçük Bahçe",
    location: "Antakya, Hatay",
    year: 2025,
    facts: [
      { label: "Alan", value: "62 m²" },
      { label: "Süre", value: "5 hafta" },
      { label: "Kapsam", value: "Tasarım + Uygulama" },
      { label: "Günlük güneş", value: "2,5 saat" },
    ],
    summary:
      "Günde yalnızca 2,5 saat doğrudan güneş alan 62 m²'lik iç avlu, gölge bitkileriyle sessiz bir bahçeye dönüştü.",
    challenge:
      "Dört tarafı duvarla çevrili avlu günde 2,5 saatten az doğrudan güneş alıyordu ve daha önce dikilen güneş sever bitkiler sürekli ölüyordu. Alan, komşu klima dış ünitelerinin sesini de taşıyordu.",
    solution:
      "Bitki paletini tamamen gölge ve yarı gölge türlerine çevirdik; renk yerine doku, koku ve yaprak formu üzerinden kurguladık. Antakya'nın avlu bahçesi geleneğine bağlı kalarak merkeze turunç ve defne yerleştirdik. Sesi maskelemek için kuzey duvarına ince perde akışlı, dinamik gürültüsü düşük bir su öğesi yerleştirdik. Duvarları kireç sıvayla kırık beyaza boyayarak mevcut ışığı avluya geri yansıttık.",
    outcome:
      "Bitki kaybı ilk yıl sıfır oldu. Su öğesi, dış ünite sesini algı düzeyinde belirgin biçimde geri plana attı ve avlu evin oturma alanının uzantısı hâline geldi.",
    materials: [
      "Kireç esaslı duvar sıvası",
      "Yarma bazalt döşeme",
      "Koyu bazalt perde akışlı su öğesi",
      "Sessiz sirkülasyon pompası",
      "Sıcak beyaz gizli duvar aydınlatması",
    ],
    plants: [
      "Citrus aurantium (turunç)",
      "Laurus nobilis (defne)",
      "Dryopteris erythrosora (eğrelti)",
      "Fatsia japonica",
      "Yosun karışımı (yerinde tutundurma)",
    ],
    image: "/images/proje-ic-avlu.jpg",
    scene: "courtyard",
    preview: previews.icAvlu,
    imageAlt:
      "Koyu taş su öğesi, akçaağaç ve eğreltilerle düzenlenmiş kapalı iç avlu bahçesi",
    featured: true,
  },
];

export const categories: ProjectCategory[] = [
  "Villa Bahçesi",
  "Çatı & Teras",
  "Site & Ortak Alan",
  "Havuz & Su",
  "Avlu & Küçük Bahçe",
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);

/** Görseli sunucu tarafında çözülmüş proje.
 *  İstemci bileşenlerine bu tipte veri geçilir — böylece `node:fs`
 *  hiçbir zaman istemci paketine sızmaz. */
export type ResolvedProject = Project & { resolvedImage: string | null };
