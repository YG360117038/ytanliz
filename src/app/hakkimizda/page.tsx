import type { Metadata } from "next";
import { CtaBand } from "@/components/home/cta-band";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SceneImage } from "@/components/ui/scene-image";
import { Section, SectionHeading } from "@/components/ui/section";
import { site } from "@/content/site";
import { previews } from "@/content/media";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Stüdyo",
  description:
    "Güven Peyzaj; tasarım, uygulama ve bakımı tek ekipte toplayan bir peyzaj mimarlığı stüdyosudur. Ekip, çalışma ilkeleri ve stüdyonun geçmişi.",
  alternates: { canonical: "/hakkimizda/" },
};

/** ⚠️ ÖRNEK İÇERİK — ekip isimleri ve stüdyo geçmişi gerçek değildir. */
const principles = [
  {
    title: "Söylediğimizi yazarız",
    body: "Bitki türü, malzeme, süre ve bütçe sözleşmeye girer. Sahada bir değişiklik gerekiyorsa, yapılmadan önce yazılı onayınıza sunulur.",
  },
  {
    title: "Taşeron zinciri kurmayız",
    body: "Uygulama ekibimiz sabittir ve stüdyoya bağlıdır. Projeyi çizen mimar sahada da bulunur; karar zinciri kısadır.",
  },
  {
    title: "Olgun ağacı korumaya çalışırız",
    body: "Bir bahçenin satın alınamayan tek varlığı zamandır. Mevcut ağacı kesmek son seçenektir; çoğu projede kurgu ağacın etrafında kurulur.",
  },
  {
    title: "Yapamayacağımız işi almayız",
    body: "Bütçe ile beklenti arasındaki fark kapanmıyorsa bunu ilk görüşmede söyleriz. Yarım kalan bir bahçe, alınmamış bir işten pahalıdır.",
  },
];

const team = [
  {
    name: "Peyzaj mimarı",
    count: "2 kişi",
    body: "Tasarım, projelendirme ve saha kontrolü.",
  },
  {
    name: "Ziraat mühendisi",
    count: "1 kişi",
    body: "Bitki sağlığı, toprak analizi ve bakım programları.",
  },
  {
    name: "Uygulama ekibi",
    count: "5 kişi",
    body: "Sert zemin, bitkilendirme, sulama ve aydınlatma imalatları.",
  },
  {
    name: "Proje koordinasyonu",
    count: "1 kişi",
    body: "Takvim, tedarik ve haftalık müşteri raporlaması.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Stüdyo"
        title="Çizen ekip, uygulayan ekiptir"
        description={`${site.foundedYear} yılından bu yana ${site.address.city} ve çevresinde peyzaj tasarımı ve uygulaması yapıyoruz. Stüdyonun kuruluş fikri basitti: tasarımla uygulamayı ayırmak, bahçelerin bozulmasının en yaygın sebebi.`}
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Stüdyo", href: "/hakkimizda/" },
        ]}
      />

      <Section tone="paper">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/5] overflow-hidden">
                <SceneImage
                  src="/images/studyo-saha.jpg"
                  previewSrc={previews.studyo.full}
                  scene="studio"
                  alt="Bahçede teknik çizim, ölçek cetveli ve taş ile ahşap malzeme numuneleri"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow mb-7">Stüdyo</p>
                <h2 className="text-4xl text-forest-900">
                  Bir bahçeyi bozan şey genellikle tasarım değildir
                </h2>

                <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft">
                  <p>
                    Çoğu projede çizim iyidir. Sorun, çizimin sahaya
                    aktarılmasında çıkar: kot birkaç santim kaydırılır, drenaj
                    &ldquo;nasılsa akar&rdquo; diye atlanır, projede yazan tür
                    bulunamayınca muadili dikilir. Tek tek küçük görünen bu
                    kararlar, iki yıl sonra bahçenin neden istenildiği gibi
                    olmadığını açıklar.
                  </p>
                  <p>
                    Bu yüzden stüdyoyu tasarım ve uygulamayı ayırmayacak şekilde
                    kurduk. Projeyi çizen mimar sahada bulunur, uygulama ekibi
                    sabittir ve işin sonunda muhatap tektir.
                  </p>
                </div>
              </Reveal>

              <Reveal className="mt-12">
                <h3 className="eyebrow mb-8">Çalışma ilkelerimiz</h3>
                <ul className="space-y-8">
                  {principles.map((principle) => (
                    <li key={principle.title} className="flex gap-5">
                      <span
                        aria-hidden="true"
                        className="mt-3 h-px w-7 shrink-0 bg-brass-500"
                      />
                      <div>
                        <span className="block text-xl text-forest-900">
                          {principle.title}
                        </span>
                        <span className="mt-2 block leading-relaxed text-ink-soft">
                          {principle.body}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="forest">
        <Container size="wide">
          <SectionHeading
            tone="light"
            eyebrow="Ekip"
            title="Dokuz kişilik sabit kadro"
            description="Proje yoğunluğuna göre büyüyüp küçülen bir taşeron havuzu yerine, aynı işi yıllardır birlikte yapan sabit bir ekip çalıştırıyoruz."
          />

          <dl className="mt-16 grid gap-px bg-sand-200/15 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Reveal key={member.name} className="bg-forest-900 p-8 lg:p-10">
                <dt>
                  <span className="block font-[family-name:var(--font-playfair)] text-3xl text-brass-500">
                    {member.count}
                  </span>
                  <span className="mt-3 block text-lg text-sand-100">
                    {member.name}
                  </span>
                </dt>
                <dd className="mt-4 text-[0.9375rem] leading-relaxed text-sage-300">
                  {member.body}
                </dd>
              </Reveal>
            ))}
          </dl>

          <p className="mt-12 max-w-2xl text-[0.9375rem] leading-relaxed text-sage-400">
            Hizmet bölgelerimiz: {site.serviceAreas.join(", ")} ve çevresi.
            Şehir dışı projeleri, saha ziyaretlerinin sıklığını baştan
            planlayabildiğimiz ölçekten itibaren değerlendiriyoruz.
          </p>
        </Container>
      </Section>

      <CtaBand />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Stüdyo", href: "/hakkimizda/" },
        ])}
      />
    </>
  );
}
