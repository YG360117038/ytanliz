import type { Metadata } from "next";
import { ConsultationForm } from "@/components/consultation-form";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Tasarım Görüşmesi",
  description:
    "Bahçeniz için tasarım görüşmesi planlayın. İlk görüşmede araziyi birlikte geziyor, sonunda gerçekçi bir bütçe aralığı paylaşıyoruz.",
  alternates: { canonical: "/iletisim/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Tasarım görüşmesi planlayın"
        description="Aşağıdaki dört adım, ilk görüşmeye hazırlıklı gelmemizi sağlıyor. Doldurması iki dakika sürer ve sizi hiçbir şeye bağlamaz."
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "İletişim", href: "/iletisim/" },
        ]}
      />

      <Section tone="paper">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-3xl text-forest-900">
                  Görüşmede ne oluyor?
                </h2>

                <ol className="mt-8 space-y-6">
                  {[
                    {
                      title: "Araziyi birlikte geziyoruz",
                      body: "Eğim, güneşlenme, rüzgâr ve mevcut bitkileri yerinde değerlendiriyoruz.",
                    },
                    {
                      title: "Nasıl kullanmak istediğinizi dinliyoruz",
                      body: "Kaç kişisiniz, bahçede ne yapmak istiyorsunuz, bakıma ne kadar vakit ayırabiliyorsunuz.",
                    },
                    {
                      title: "Gerçekçi bir bütçe aralığı veriyoruz",
                      body: "Görüşmenin sonunda tahmini değil, tutacak bir aralık paylaşıyoruz. Tutmayacaksa projeye başlamıyoruz.",
                    },
                  ].map((item, index) => (
                    <li key={item.title} className="flex gap-5">
                      <span className="font-[family-name:var(--font-playfair)] text-brass-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <span className="block font-medium text-forest-900">
                          {item.title}
                        </span>
                        <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-ink-soft">
                          {item.body}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-12 border-t border-forest-900/12 pt-10">
                  <h3 className="eyebrow mb-6">Doğrudan ulaşın</h3>

                  <address className="space-y-4 not-italic">
                    <p>
                      <a
                        href={`tel:${site.phoneHref}`}
                        className="font-[family-name:var(--font-playfair)] text-2xl text-forest-900"
                      >
                        {site.phone}
                      </a>
                    </p>
                    <p>
                      <a
                        href={`mailto:${site.email}`}
                        className="text-ink-soft transition-colors duration-300 hover:text-forest-900"
                      >
                        {site.email}
                      </a>
                    </p>
                    <p className="leading-relaxed text-ink-soft">
                      {site.address.street}
                      <br />
                      {site.address.postalCode} {site.address.district} /{" "}
                      {site.address.city}
                    </p>
                    <p className="text-[0.9375rem] text-sage-500">
                      {site.openingHours}
                    </p>
                  </address>

                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-forest-900/25 px-6 py-3 text-[0.9375rem] text-forest-900 transition-colors duration-300 hover:bg-forest-900 hover:text-sand-100"
                  >
                    WhatsApp ile yazın
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "İletişim", href: "/iletisim/" },
        ])}
      />
    </>
  );
}
