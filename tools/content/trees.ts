/* ------------------------------------------------------------------
   FİDANLIK KATALOĞU

   İşin ikinci kolu: ağaç ve fidan satışı. Peyzaj hizmetinden farklı bir
   müşteriye, farklı bir niyetle hitap eder:

     Peyzaj müşterisi  → "bahçemi tasarlatmak istiyorum" · uzun karar,
                          güven arar, portfolyo ve süreç okur
     Fidan müşterisi   → "3 metrelik zeytin kaç para, ne zaman dikilir"
                          · hızlı karar, ölçü ve fiyat arar

   Bu yüzden katalog, peyzaj sayfalarının aksine kısa ve veri yoğundur:
   boy, saksı hacmi, dikim dönemi, su ihtiyacı, fiyat aralığı.

   ⚠️ FİYATLAR YER TUTUCUDUR. Yayına almadan önce gerçek fiyatlarınızla
   değiştirin veya `priceBand` alanını tamamen kaldırıp "Fiyat için
   arayın" gösterimine geçin.

   Türler Hatay'ın Akdeniz iklimine göre seçilmiştir; bölgenin doğal maki
   örtüsü (defne, mersin, keçiboynuzu, zakkum, yabani zeytin) ve avlu
   geleneğinin meyveleri (turunç, nar, yenidünya) esas alınmıştır.
   ------------------------------------------------------------------ */

export type TreeCategory =
  | "Meyve ve narenciye"
  | "Gölge ağacı"
  | "Dikey form"
  | "Çalı ve örtücü";

export type TreeSize = {
  /** Fidanlıkta konuşulan ölçü — boy veya gövde çevresi. */
  label: string;
  /** Kap hacmi ya da kök tipi. */
  pot: string;
  /** ⚠️ Yer tutucu fiyat aralığı. */
  priceBand: string;
};

export type Tree = {
  slug: string;
  name: string;
  botanical: string;
  category: TreeCategory;
  /** Kartlarda ve listede görünen tek cümle. */
  summary: string;
  /** Detay sayfasının giriş paragrafı. */
  intro: string;
  sizes: TreeSize[];
  /** Olgun boy (metre) — ölçek diyagramı bu değeri kullanır. */
  matureHeight: number;
  /** Olgun taç genişliği (metre). */
  matureSpread: number;
  facts: {
    sun: "Tam güneş" | "Yarı gölge" | "Gölge";
    water: "Az" | "Orta" | "Yüksek";
    salt: "Yüksek" | "Orta" | "Düşük";
    growth: "Yavaş" | "Orta" | "Hızlı";
    evergreen: boolean;
  };
  /** Dikim için en uygun dönem. */
  planting: string;
  /** Bölgeye özgü, satın alanın işine yarayacak tek uyarı. */
  note: string;
  /** Nerede iyi çalışır. */
  usedFor: string[];
};

export const trees: Tree[] = [
  {
    slug: "zeytin",
    name: "Zeytin",
    botanical: "Olea europaea",
    category: "Gölge ağacı",
    summary: "Gümüş yapraklı, kuraklığa dayanıklı; yaşlandıkça değerlenen tek ağaç.",
    intro:
      "Zeytin, bahçede zamanla değeri artan nadir ağaçlardan biridir: gövdesi yaşlandıkça karakter kazanır ve olgun bir zeytin, satın alınabilecek en güçlü peyzaj öğesidir. Kuraklığa dayanıklıdır, ama kök boğazında duran suya dayanmaz — Hatay'da kaybedilen zeytinlerin çoğu susuzluktan değil, fazla sudan gider.",
    sizes: [
      { label: "Boy 150–200 cm", pot: "35 lt saksı", priceBand: "₺₺" },
      { label: "Gövde çevresi 20–30 cm", pot: "Torbalı kök", priceBand: "₺₺₺" },
      { label: "Gövde çevresi 60–80 cm (yaşlı)", pot: "Torbalı kök", priceBand: "₺₺₺₺" },
    ],
    matureHeight: 8,
    matureSpread: 7,
    facts: { sun: "Tam güneş", water: "Az", salt: "Yüksek", growth: "Yavaş", evergreen: true },
    planting: "Sonbahar (Ekim–Aralık) veya erken ilkbahar",
    note:
      "Dikim çukurunun dibine mutlaka drenaj malzemesi konmalı. Killi Amik toprağında çukur, suyu tutan bir kova gibi çalışır ve kök birkaç sezonda çürür.",
    usedFor: ["Villa bahçesi odak ağacı", "Kıyı bahçeleri", "Kurağa dayanıklı düzenlemeler"],
  },
  {
    slug: "defne",
    name: "Defne",
    botanical: "Laurus nobilis",
    category: "Çalı ve örtücü",
    summary: "Hatay'ın simge bitkisi; kokulu, budamaya elverişli, her mevsim yeşil.",
    intro:
      "Defne bu toprakların bitkisidir — Hatay'ın doğal maki örtüsünün ana türlerinden biri ve ilçelerden birine adını veren ağaç. Budamayı çok iyi kaldırır: serbest bırakılırsa 8 metreye çıkan bir ağaç, düzenli budamayla 1,5 metrelik sıkı bir çit olur. Yaprağı mutfakta kullanılır.",
    sizes: [
      { label: "Boy 60–80 cm", pot: "10 lt saksı", priceBand: "₺" },
      { label: "Boy 120–150 cm", pot: "25 lt saksı", priceBand: "₺₺" },
      { label: "Top form, çap 60 cm", pot: "45 lt saksı", priceBand: "₺₺₺" },
    ],
    matureHeight: 8,
    matureSpread: 4,
    facts: { sun: "Yarı gölge", water: "Orta", salt: "Orta", growth: "Orta", evergreen: true },
    planting: "Sonbahar veya ilkbahar",
    note:
      "Çit olarak kullanılacaksa fidanlar 60–70 cm aralıkla dikilir. Daha sık dikim, alttan kelleşmeye yol açar.",
    usedFor: ["Çit ve perde", "Avlu bahçesi", "Kokulu bitki grubu", "Saksıda top form"],
  },
  {
    slug: "portakal",
    name: "Portakal",
    botanical: "Citrus sinensis",
    category: "Meyve ve narenciye",
    summary: "Hatay avlusunun klasiği: kışın meyve, ilkbaharda çiçek kokusu.",
    intro:
      "Narenciye, Hatay bahçesinin karakterini belirleyen gruptur. Portakal hem gölge verir hem meyve, hem de ilkbaharda avluyu dolduran çiçek kokusunu getirir. Dörtyol–Payas–Erzin hattında zaten yaygın; bahçe tasarımında kesilecek bir şey değil, kurgunun omurgası yapılacak bir varlıktır.",
    sizes: [
      { label: "Boy 100–130 cm", pot: "20 lt saksı", priceBand: "₺₺" },
      { label: "Boy 150–200 cm, taçlı", pot: "40 lt saksı", priceBand: "₺₺₺" },
    ],
    matureHeight: 6,
    matureSpread: 5,
    facts: { sun: "Tam güneş", water: "Yüksek", salt: "Düşük", growth: "Orta", evergreen: true },
    planting: "İlkbahar (Mart–Nisan)",
    note:
      "Kök boğazına toprak yığılmamalı. Bölgede en sık görülen narenciye hatası budur: gövde boğazı nemde kalır ve ağaç yıllar içinde çürür.",
    usedFor: ["Avlu bahçesi", "Meyve bahçesi", "Kokulu grup", "Gölge"],
  },
  {
    slug: "limon",
    name: "Limon",
    botanical: "Citrus limon",
    category: "Meyve ve narenciye",
    summary: "Yıl boyu meyve veren, saksıda da yetişebilen küçük narenciye.",
    intro:
      "Limon, narenciye grubunun en çok kullanılanıdır çünkü yılın büyük bölümünde meyve taşır. Küçük kalması onu teras ve avlu için elverişli kılar; saksıda yetiştirilebilen az sayıda meyve ağacından biridir. Soğuğa narenciyenin geri kalanından daha duyarlıdır.",
    sizes: [
      { label: "Boy 80–120 cm", pot: "20 lt saksı", priceBand: "₺₺" },
      { label: "Boy 150–180 cm, taçlı", pot: "35 lt saksı", priceBand: "₺₺₺" },
    ],
    matureHeight: 4,
    matureSpread: 3.5,
    facts: { sun: "Tam güneş", water: "Yüksek", salt: "Düşük", growth: "Orta", evergreen: true },
    planting: "İlkbahar",
    note:
      "Belen gibi yüksek ve rüzgârlı yerleşimlerde açık alana dikilmemeli; gece sıcaklıkları limonu zorlar. Saksıda kışın korunaklı yere alınabilir.",
    usedFor: ["Teras ve saksı", "Avlu", "Mutfak bahçesi"],
  },
  {
    slug: "nar",
    name: "Nar",
    botanical: "Punica granatum",
    category: "Meyve ve narenciye",
    summary: "Turuncu çiçeği ve kırmızı meyvesiyle iki mevsim renk veren dayanıklı ağaç.",
    intro:
      "Nar, bakımı en kolay meyve ağaçlarından biridir ve peyzajda çift görev yapar: yaz başında canlı turuncu çiçekler, sonbaharda kırmızı meyveler. Kuraklığa ve tuza dayanır, bu yüzden kıyı bahçelerinde narenciyenin tutunamadığı yerlerde iyi bir alternatiftir.",
    sizes: [
      { label: "Boy 80–120 cm", pot: "15 lt saksı", priceBand: "₺" },
      { label: "Boy 150–200 cm", pot: "30 lt saksı", priceBand: "₺₺" },
      { label: "Bodur form (Nana)", pot: "10 lt saksı", priceBand: "₺" },
    ],
    matureHeight: 5,
    matureSpread: 4,
    facts: { sun: "Tam güneş", water: "Az", salt: "Yüksek", growth: "Orta", evergreen: false },
    planting: "Sonbahar veya kış sonu",
    note:
      "Meyve çatlamasını önlemek için olgunlaşma döneminde sulama düzenli tutulmalı; kurudan sonra ani bol su meyveyi çatlatır.",
    usedFor: ["Meyve bahçesi", "Kıyı bahçesi", "Çit", "Saksı (bodur form)"],
  },
  {
    slug: "yenidunya",
    name: "Yenidünya",
    botanical: "Eriobotrya japonica",
    category: "Meyve ve narenciye",
    summary: "Geniş yapraklı, hızlı gölge veren; ilkbaharın ilk meyvesi.",
    intro:
      "Yenidünya, gölgeye en hızlı ulaşan meyve ağaçlarından biridir. Büyük ve kalın yaprakları yoğun bir gölge oluşturur; Hatay avlularında bu yüzden yaygındır. Meyvesi ilkbaharın ilk meyvesi olarak gelir, diğer meyveler daha olgunlaşmamışken.",
    sizes: [
      { label: "Boy 100–150 cm", pot: "20 lt saksı", priceBand: "₺₺" },
      { label: "Boy 180–220 cm", pot: "40 lt saksı", priceBand: "₺₺₺" },
    ],
    matureHeight: 7,
    matureSpread: 6,
    facts: { sun: "Tam güneş", water: "Orta", salt: "Orta", growth: "Hızlı", evergreen: true },
    planting: "Sonbahar",
    note:
      "Geniş taç yaptığı için binaya en az 4 metre mesafeye dikilmeli; yakın dikilen yenidünya birkaç yılda cepheyi kapatır.",
    usedFor: ["Hızlı gölge", "Avlu bahçesi", "Meyve bahçesi"],
  },
  {
    slug: "servi",
    name: "Servi",
    botanical: "Cupressus sempervirens 'Stricta'",
    category: "Dikey form",
    summary: "Dar ve dikey; bahçeye ritim ve sınır veren klasik Akdeniz formu.",
    intro:
      "Servi, peyzajda gölge için değil ritim için dikilir. Dar ve dikey formu yatay bahçe düzlemini kırar, bakışı yukarı çeker ve mekâna sınır çizer. Havuz kenarında ve giriş akslarında sıralı kullanımı Akdeniz peyzajının en tanınır kurgusudur.",
    sizes: [
      { label: "Boy 150–200 cm", pot: "25 lt saksı", priceBand: "₺₺" },
      { label: "Boy 250–300 cm", pot: "50 lt saksı", priceBand: "₺₺₺" },
      { label: "Boy 350–400 cm", pot: "Torbalı kök", priceBand: "₺₺₺₺" },
    ],
    matureHeight: 15,
    matureSpread: 2,
    facts: { sun: "Tam güneş", water: "Az", salt: "Yüksek", growth: "Orta", evergreen: true },
    planting: "Sonbahar veya ilkbahar",
    note:
      "Sıralı dikimde aralık en az 2 metre olmalı. Daha sık dikilen serviler birbirini gölgeleyip alttan kızarır ve form bozulur.",
    usedFor: ["Havuz kenarı", "Giriş aksı", "Sınır ve perde", "Rüzgâr kıran"],
  },
  {
    slug: "cinar",
    name: "Çınar",
    botanical: "Platanus orientalis",
    category: "Gölge ağacı",
    summary: "Meydan ağacı: en geniş gölgeyi veren, en uzun yaşayan tür.",
    intro:
      "Çınar, gölge için dikilen ağaçların en büyüğüdür ve doğru yere dikildiğinde nesiller boyu kalır. Ama bu ölçek aynı zamanda kısıttır: küçük bir villa bahçesinde çınar, on yıl içinde bahçenin tamamını gölgeler ve altında başka hiçbir şey yetişmez.",
    sizes: [
      { label: "Gövde çevresi 8–10 cm", pot: "Torbalı kök", priceBand: "₺₺" },
      { label: "Gövde çevresi 14–16 cm", pot: "Torbalı kök", priceBand: "₺₺₺" },
      { label: "Gövde çevresi 25–30 cm", pot: "Torbalı kök", priceBand: "₺₺₺₺" },
    ],
    matureHeight: 25,
    matureSpread: 20,
    facts: { sun: "Tam güneş", water: "Yüksek", salt: "Düşük", growth: "Hızlı", evergreen: false },
    planting: "Kış sonu (yapraksız dönem)",
    note:
      "Kökü güçlüdür ve altyapıyı zorlar. Binaya, havuza ve kanalizasyon hattına en az 8 metre mesafe bırakılmalı.",
    usedFor: ["Site ortak alanı", "Meydan ve otopark gölgesi", "Geniş parsel"],
  },
  {
    slug: "dut",
    name: "Dut",
    botanical: "Morus alba",
    category: "Gölge ağacı",
    summary: "Hızlı büyüyen, geniş gölgeli klasik avlu ağacı.",
    intro:
      "Dut, gölgeye en hızlı ulaşan ağaçlardan biridir ve Anadolu avlusunun geleneksel gölge ağacıdır. Yaprağını kışın döktüğü için yazın gölge, kışın güneş verir — bu, Akdeniz ikliminde tam olarak istenen davranıştır.",
    sizes: [
      { label: "Gövde çevresi 8–10 cm", pot: "Torbalı kök", priceBand: "₺₺" },
      { label: "Gövde çevresi 14–16 cm", pot: "Torbalı kök", priceBand: "₺₺₺" },
      { label: "Şemsiye form (aşılı)", pot: "Torbalı kök", priceBand: "₺₺₺₺" },
    ],
    matureHeight: 12,
    matureSpread: 12,
    facts: { sun: "Tam güneş", water: "Orta", salt: "Orta", growth: "Hızlı", evergreen: false },
    planting: "Kış sonu",
    note:
      "Meyveli çeşitler döşeme ve oturma alanlarını lekeler. Terasa yakın dikimlerde meyvesiz (erkek) çeşit tercih edilmeli.",
    usedFor: ["Avlu gölgesi", "Oturma alanı", "Site ortak alanı"],
  },
  {
    slug: "keciboynuzu",
    name: "Keçiboynuzu",
    botanical: "Ceratonia siliqua",
    category: "Gölge ağacı",
    summary: "Susuz yaşayan, tuza dayanan yerli maki ağacı; kıyının en dayanıklısı.",
    intro:
      "Keçiboynuzu, bölgenin doğal maki örtüsünün ağaç boyutundaki üyesidir. Tuz serpintisine ve kuraklığa aynı anda dayanan az sayıda türden biri — İskenderun ve Samandağ kıyı hattında, başka ağaçların tutunamadığı yerlerde çalışır. Yavaş büyür ama neredeyse hiç bakım istemez.",
    sizes: [
      { label: "Boy 100–150 cm", pot: "25 lt saksı", priceBand: "₺₺" },
      { label: "Boy 200–250 cm", pot: "50 lt saksı", priceBand: "₺₺₺" },
    ],
    matureHeight: 10,
    matureSpread: 10,
    facts: { sun: "Tam güneş", water: "Az", salt: "Yüksek", growth: "Yavaş", evergreen: true },
    planting: "Sonbahar",
    note:
      "İlk iki yıl düzenli sulanmalı; tutunduktan sonra sulamaya neredeyse hiç ihtiyaç duymaz. Erken dönemde kuru bırakmak en sık yapılan hatadır.",
    usedFor: ["Kıyı bahçesi", "Rüzgâr kıran", "Kurağa dayanıklı düzenleme"],
  },
  {
    slug: "palmiye",
    name: "Washingtonia Palmiye",
    botanical: "Washingtonia robusta",
    category: "Dikey form",
    summary: "Hızlı yükselen, tuza dayanıklı kıyı palmiyesi.",
    intro:
      "Palmiye, kıyı peyzajının hızlı ölçek kazandıran öğesidir: birkaç yılda göz hizasının üzerine çıkar ve bahçeye dikey bir aks kurar. Tuz serpintisine dayanır, bu yüzden İskenderun ve Arsuz sahilinde yaygındır.",
    sizes: [
      { label: "Gövde boyu 100–150 cm", pot: "Torbalı kök", priceBand: "₺₺₺" },
      { label: "Gövde boyu 250–300 cm", pot: "Torbalı kök", priceBand: "₺₺₺₺" },
    ],
    matureHeight: 20,
    matureSpread: 4,
    facts: { sun: "Tam güneş", water: "Orta", salt: "Yüksek", growth: "Hızlı", evergreen: true },
    planting: "İlkbahar sonu — sıcak toprak ister",
    note:
      "Kuru yaprakların düzenli temizlenmesi gerekir; bırakılan etek hem yangın riski hem de kemirgen barınağı oluşturur.",
    usedFor: ["Kıyı bahçesi", "Havuz çevresi", "Giriş aksı", "Otel ve tesis"],
  },
  {
    slug: "zakkum",
    name: "Zakkum",
    botanical: "Nerium oleander",
    category: "Çalı ve örtücü",
    summary: "Yaz boyu çiçekli, tuza ve kuraklığa dayanıklı perde çalısı.",
    intro:
      "Zakkum, Akdeniz'in en dayanıklı çiçekli çalısıdır: yazın en sıcak aylarında, sulamanın en zor olduğu dönemde çiçek açar. Tuza dayanıklılığı sayesinde deniz cephesi bahçelerinde ilk savunma hattı olarak kullanılır.",
    sizes: [
      { label: "Boy 60–80 cm", pot: "10 lt saksı", priceBand: "₺" },
      { label: "Boy 120–150 cm", pot: "25 lt saksı", priceBand: "₺₺" },
    ],
    matureHeight: 4,
    matureSpread: 3,
    facts: { sun: "Tam güneş", water: "Az", salt: "Yüksek", growth: "Hızlı", evergreen: true },
    planting: "Sonbahar veya ilkbahar",
    note:
      "Bitkinin tüm kısımları zehirlidir. Çocuk oyun alanlarına ve hayvan barınaklarına yakın dikilmemeli — bu, satın alırken bilinmesi gereken en önemli özelliğidir.",
    usedFor: ["Perde ve sınır", "Kıyı bahçesi", "Yol kenarı", "Az bakımlı alanlar"],
  },
  {
    slug: "mersin",
    name: "Mersin",
    botanical: "Myrtus communis",
    category: "Çalı ve örtücü",
    summary: "Küçük yapraklı, kokulu yerli maki çalısı; sık çit yapar.",
    intro:
      "Mersin, bölgenin doğal örtüsünden gelen ve budamayla çok sıkı bir form tutabilen çalıdır. Küçük parlak yaprakları ve beyaz çiçekleriyle hem koku hem doku verir. Defneye göre daha küçük kalır, bu yüzden alçak çit ve bordür için daha uygundur.",
    sizes: [
      { label: "Boy 40–60 cm", pot: "5 lt saksı", priceBand: "₺" },
      { label: "Boy 80–100 cm", pot: "15 lt saksı", priceBand: "₺₺" },
    ],
    matureHeight: 3,
    matureSpread: 2.5,
    facts: { sun: "Tam güneş", water: "Az", salt: "Yüksek", growth: "Orta", evergreen: true },
    planting: "Sonbahar veya ilkbahar",
    note:
      "Alçak çit için 40 cm aralıkla dikilir. Çiçeklenmeyi kaçırmamak için budama, çiçek sonrası yapılmalı.",
    usedFor: ["Alçak çit ve bordür", "Avlu bahçesi", "Kokulu grup", "Kıyı bahçesi"],
  },
  {
    slug: "begonvil",
    name: "Begonvil",
    botanical: "Bougainvillea glabra",
    category: "Çalı ve örtücü",
    summary: "Duvar ve pergolayı kaplayan, yaz boyu yoğun renk veren tırmanıcı.",
    intro:
      "Begonvil, Akdeniz bahçesine rengi getiren bitkidir. Duvar, pergola ve cephe boyunca hızla yayılır; sıcağı ve kuraklığı sever. Renk verdiği kısımlar aslında çiçek değil, brakte denen renkli yapraklardır — bu yüzden renk aylarca kalır.",
    sizes: [
      { label: "Boy 80–120 cm, herekli", pot: "15 lt saksı", priceBand: "₺₺" },
      { label: "Boy 200 cm+, kafesli", pot: "35 lt saksı", priceBand: "₺₺₺" },
    ],
    matureHeight: 8,
    matureSpread: 6,
    facts: { sun: "Tam güneş", water: "Az", salt: "Yüksek", growth: "Hızlı", evergreen: true },
    planting: "İlkbahar",
    note:
      "Fazla su ve fazla gübre yaprak yapar, renk yapmaz. Çiçeklenme için bilinçli olarak az sulanmalıdır — bu, en sık yapılan bakım hatasıdır.",
    usedFor: ["Pergola ve kameriye", "Sağır duvar", "Cephe", "Teras"],
  },
];

export const treeCategories: TreeCategory[] = [
  "Meyve ve narenciye",
  "Gölge ağacı",
  "Dikey form",
  "Çalı ve örtücü",
];

export const getTree = (slug: string) => trees.find((t) => t.slug === slug);
