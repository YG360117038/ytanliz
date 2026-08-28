import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Gizlilik ve KVKK Aydınlatma Metni",
  description:
    "Kişisel verilerin işlenmesine ilişkin aydınlatma metni ve çerez politikası.",
  alternates: { canonical: "/gizlilik/" },
  robots: { index: false, follow: true },
};

/* ⚠️ ÖRNEK METİN — HUKUKİ TAVSİYE DEĞİLDİR.
   Yayına almadan önce bu metnin bir hukuk danışmanı tarafından
   şirketinizin gerçek veri işleme süreçlerine göre düzenlenmesi gerekir. */

const sections = [
  {
    title: "Veri sorumlusu",
    body: `Kişisel verileriniz, veri sorumlusu sıfatıyla ${site.legalName} tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında işlenmektedir.`,
  },
  {
    title: "İşlenen veriler",
    body: "Sitedeki danışmanlık formu aracılığıyla ad soyad, telefon numarası, e-posta adresi ile projenize ilişkin verdiğiniz alan, bölge, bütçe aralığı ve zamanlama bilgileri işlenmektedir.",
  },
  {
    title: "İşleme amacı",
    body: "Bu veriler yalnızca talebinizin değerlendirilmesi, size dönüş yapılması ve teklif hazırlanması amacıyla işlenir. Pazarlama amaçlı kullanılmaz ve üçüncü kişilerle paylaşılmaz.",
  },
  {
    title: "Saklama süresi",
    body: "Verileriniz, talebinizin sonuçlanmasının ardından ilgili mevzuatta öngörülen süreler boyunca saklanır ve sürenin sonunda silinir.",
  },
  {
    title: "Haklarınız",
    body: `KVKK'nın 11. maddesi uyarınca verilerinize erişme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Taleplerinizi ${site.email} adresine iletebilirsiniz.`,
  },
  {
    title: "Çerezler",
    body: "Bu sitede reklam veya profilleme amaçlı çerez kullanılmamaktadır. Yalnızca sitenin çalışması için gereken teknik çerezler kullanılır.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="Gizlilik ve KVKK Aydınlatma Metni"
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Gizlilik", href: "/gizlilik/" },
        ]}
      />

      <Section tone="paper">
        <Container size="narrow">
          <p className="border-l-2 border-brass-500 bg-sand-200 px-6 py-5 text-[0.9375rem] leading-relaxed text-ink-soft">
            <strong className="text-forest-900">Not:</strong> Aşağıdaki metin
            örnek bir taslaktır ve hukuki tavsiye niteliği taşımaz. Yayına
            almadan önce şirketinizin gerçek veri işleme süreçlerine göre bir
            hukuk danışmanı tarafından düzenlenmelidir.
          </p>

          <div className="mt-14 space-y-12">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl text-forest-900">{section.title}</h2>
                <p className="mt-4 leading-relaxed text-ink-soft">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
