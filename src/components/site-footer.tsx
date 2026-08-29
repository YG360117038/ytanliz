import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { services } from "@/content/services";
import { regions } from "@/content/regions";
import { navigation, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer data-tone="dark" className="bg-forest-950 text-sand-200">
      <Container size="wide" className="py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-[0.9375rem] leading-relaxed text-sage-300">
              {site.shortDescription}
            </p>
            <p className="mt-8 font-[family-name:var(--font-playfair)] text-xl italic text-brass-400">
              {site.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow mb-6">Hizmetler</h2>
            <ul className="space-y-3.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/hizmetler/${service.slug}/`}
                    className="text-[0.9375rem] text-sage-300 transition-colors duration-300 hover:text-sand-100"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow mb-6">Stüdyo</h2>
            <ul className="space-y-3.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9375rem] text-sage-300 transition-colors duration-300 hover:text-sand-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow mb-6">İletişim</h2>
            <address className="space-y-3.5 not-italic text-[0.9375rem] text-sage-300">
              <p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="transition-colors duration-300 hover:text-sand-100"
                >
                  {site.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors duration-300 hover:text-sand-100"
                >
                  {site.email}
                </a>
              </p>
              <p className="leading-relaxed">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.district} /{" "}
                {site.address.city}
              </p>
              <p className="pt-1 text-sage-400">{site.openingHours}</p>
            </address>

            <div className="mt-7 flex gap-3">
              {Object.entries(site.social).map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-sand-200/20 px-4 py-2 text-[0.8125rem] capitalize text-sage-300 transition-colors duration-300 hover:border-sand-200/60 hover:text-sand-100"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Hizmet bölgeleri — her ilçe kendi sayfasına bağlanır.
            İç bağlantı ağı, yerel aramada bu sayfaların bulunmasını sağlar. */}
        <div className="mt-16 border-t border-sand-200/10 pt-8">
          <h2 className="eyebrow mb-5">
            {site.address.city} hizmet bölgeleri
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
            {regions.map((region) => (
              <li key={region.slug}>
                <Link
                  href={`/bolgeler/${region.slug}/`}
                  className="text-[0.8125rem] text-sage-300 transition-colors duration-300 hover:text-sand-100"
                >
                  {region.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-sand-200/10 pt-8 text-[0.8125rem] text-sage-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Tüm hakları saklıdır.
          </p>
          <p>
            <Link
              href="/gizlilik/"
              className="transition-colors duration-300 hover:text-sand-100"
            >
              Gizlilik ve KVKK Aydınlatma Metni
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
