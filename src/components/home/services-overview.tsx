import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { services } from "@/content/services";

export function ServicesOverview() {
  return (
    <Section tone="paper">
      <Container size="wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Hizmetler"
            title="Tasarımdan bakıma, tek sözleşme"
            description="Peyzajda en sık görülen sorun tasarım ile uygulamanın farklı ellerde olmasıdır: çizimdeki kot tutmaz, bitki türü benzeriyle değiştirilir, drenaj atlanır. Zinciri kısa tutuyoruz."
          />
          <TextLink href="/hizmetler/" className="shrink-0">
            Tüm hizmetler
          </TextLink>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-sm bg-forest-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={(index % 3) * 90}>
              <Link
                href={`/hizmetler/${service.slug}/`}
                className="group flex h-full flex-col bg-paper p-8 transition-colors duration-500 hover:bg-sand-100 lg:p-10"
              >
                <span className="font-[family-name:var(--font-playfair)] text-sm text-brass-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-2xl text-forest-900">
                  {service.title}
                </h3>

                <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {service.summary}
                </p>

                <span className="mt-7 inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.14em] text-sage-500">
                  {service.duration}
                  <span
                    aria-hidden="true"
                    className="text-brass-500 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
