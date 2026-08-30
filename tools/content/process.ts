/* Süreç — BRAND.md §3: "görünür metodoloji".
   Rakiplerin göstermediği şey budur; premium alıcıyı ikna eden de budur. */

export type ProcessStep = {
  number: string;
  title: string;
  duration: string;
  description: string;
  /** Bu adımın sonunda müşterinin eline geçen somut şey. */
  output: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Keşif ve Ön Değerlendirme",
    duration: "1 ziyaret · 60–90 dakika",
    description:
      "Araziyi birlikte geziyoruz. Nasıl kullanmak istediğinizi, kaç kişi olduğunuzu, bahçeye ne kadar vakit ayırabileceğinizi konuşuyoruz. Aynı ziyarette eğimi, güneşlenmeyi, mevcut bitkileri ve toprağı yerinde değerlendiriyoruz.",
    output: "Kapsam özeti ve gerçekçi bir bütçe aralığı",
  },
  {
    number: "02",
    title: "Etüt ve Konsept",
    duration: "2–3 hafta",
    description:
      "Araziyi ölçüyor, kot ve drenaj analizini çıkarıyoruz. Ardından iki farklı kurgu sunuyoruz — birini seçmeniz için değil, tercihlerinizi netleştirmek için. Bu aşamada karar vermek ucuzdur; uygulamada değiştirmek pahalıdır.",
    output: "Rölöve, iki konsept alternatifi ve bitki yaklaşımı",
  },
  {
    number: "03",
    title: "Uygulama Projesi",
    duration: "2–3 hafta",
    description:
      "Seçilen kurguyu uygulanabilir belgeye çeviriyoruz: ölçekli paftalar, sert zemin detayları, sulama ve aydınlatma projesi, tür bazında bitki listesi. Metraj ve bütçe tablosu kalem kalem açılır — sürpriz kalem çıkmaz.",
    output: "Tam proje seti, metraj ve kalem bazında bütçe",
  },
  {
    number: "04",
    title: "Uygulama",
    duration: "6–14 hafta",
    description:
      "Sahada tek ekip çalışır ve projeyi çizen mimar uygulamada da bulunur. Her hafta fotoğraflı ilerleme raporu gönderilir. Projeden sapma gerektiren bir durum çıkarsa, yapılmadan önce yazılı olarak onayınıza sunulur.",
    output: "Haftalık ilerleme raporu ve tamamlanan bahçe",
  },
  {
    number: "05",
    title: "Teslim ve Yaşatma",
    duration: "2 yıl garanti · sürekli bakım",
    description:
      "Teslimde bahçenin kullanma kılavuzunu bırakıyoruz: sulama takvimi, budama zamanları, bitki künyesi. Bitkiler iki yıl garantilidir. Bir bahçenin teslim günü en zayıf hâli olduğu için asıl iş burada başlar.",
    output: "Bakım el kitabı, garanti belgesi ve bakım programı",
  },
];
