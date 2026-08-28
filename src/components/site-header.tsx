"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { navigation, primaryCta, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /** Yalnızca tam ekran hero'su olan ana sayfada başlık görselin üstüne biner. */
  const isOverlayPage = pathname === "/";
  const transparent = isOverlayPage && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** Rota değişince menüyü kapat. */
  useEffect(() => setMenuOpen(false), [pathname]);

  /** Menü açıkken arka planın kaymasını engelle. */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /** Escape ile kapat — klavye erişilebilirliği. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        transparent
          ? "bg-transparent py-6"
          : "border-b border-forest-900/10 bg-paper/90 py-4 backdrop-blur-md",
      )}
    >
      <Container size="wide">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name} — ana sayfa`}>
            <Logo tone={transparent ? "light" : "dark"} />
          </Link>

          <nav
            aria-label="Ana menü"
            className="hidden items-center gap-9 lg:flex"
          >
            {navigation.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative text-[0.9375rem] transition-colors duration-300",
                    "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-brass-500 after:transition-all after:duration-300",
                    active ? "after:w-full" : "after:w-0 hover:after:w-full",
                    transparent
                      ? "text-sand-100/90 hover:text-sand-100"
                      : "text-ink-soft hover:text-forest-900",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={primaryCta.href}
              className={cn(
                "hidden rounded-full px-6 py-3 text-[0.875rem] font-medium transition-all duration-300 md:inline-flex",
                transparent
                  ? "border border-sand-100/35 text-sand-100 hover:bg-sand-100 hover:text-forest-900"
                  : "bg-forest-900 text-sand-100 hover:bg-forest-800",
              )}
            >
              {primaryCta.labelShort}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
                transparent
                  ? "border-sand-100/35 text-sand-100"
                  : "border-forest-900/20 text-forest-900",
              )}
            >
              <span className="sr-only">
                {menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <>
                    <path d="M6 6l12 12" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 8h16" />
                    <path d="M4 16h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobil menü */}
      {menuOpen ? (
        <div className="fixed inset-0 top-[76px] z-40 bg-paper lg:hidden">
          <Container className="flex h-full flex-col justify-between py-10">
            <nav aria-label="Mobil menü" className="flex flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-forest-900/10 py-5 font-[family-name:var(--font-playfair)] text-3xl text-forest-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="space-y-5 pb-12">
              <Link
                href={primaryCta.href}
                className="flex w-full items-center justify-center rounded-full bg-forest-900 px-7 py-4 text-sand-100"
              >
                {primaryCta.label}
              </Link>
              <a
                href={`tel:${site.phoneHref}`}
                className="block text-center text-ink-soft"
              >
                {site.phone}
              </a>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
