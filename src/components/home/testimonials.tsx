import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  return (
    <Section tone="paper">
      <Container size="wide">
        <SectionHeading
          eyebrow="Referanslar"
          title="Müşterilerimizin anlattığı"
          description="Aşağıdaki yorumlar övgü değil, gözlem içerir — bir bahçenin nasıl kurgulandığını en iyi, o bahçede yaşayan anlatır."
        />

        <ul className="mt-16 grid gap-px overflow-hidden bg-forest-900/10 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Reveal
              as="li"
              key={testimonial.author + testimonial.project}
              delay={(index % 2) * 100}
              className="flex h-full flex-col bg-paper p-9 lg:p-12"
            >
              <span
                aria-hidden="true"
                className="font-[family-name:var(--font-playfair)] text-5xl leading-none text-brass-500/45"
              >
                &ldquo;
              </span>

              <blockquote className="mt-5 flex-1">
                <p className="text-lg leading-relaxed text-ink">
                  {testimonial.quote}
                </p>
              </blockquote>

              <figcaption className="mt-8 border-t border-forest-900/10 pt-6">
                <span className="block font-medium text-forest-900">
                  {testimonial.author}
                </span>
                <span className="mt-1 block text-[0.875rem] text-sage-500">
                  {testimonial.role} · {testimonial.project}
                </span>
              </figcaption>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
