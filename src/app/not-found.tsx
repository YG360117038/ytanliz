import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section
      data-tone="dark"
      className="flex min-h-[70svh] items-center bg-forest-900 pt-28 text-sand-100"
    >
      <Container size="narrow" className="py-24 text-center">
        <p className="eyebrow mb-7">404</p>
        <h1 className="text-[clamp(2.25rem,5vw,3.5rem)]">
          Bu sayfa bulunamadı
        </h1>
        <p className="mx-auto mt-7 max-w-md leading-relaxed text-sage-300">
          Aradığınız sayfa taşınmış veya hiç var olmamış olabilir. Projelerimize
          göz atabilir ya da doğrudan bize yazabilirsiniz.
        </p>
        <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/projeler/" variant="light">
            Projeleri inceleyin
          </Button>
          <Button href="/" variant="ghost">
            Ana sayfaya dönün
          </Button>
        </div>
      </Container>
    </section>
  );
}
