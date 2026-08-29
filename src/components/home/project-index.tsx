"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { ResolvedImage } from "@/components/ui/image-placeholder";
import type { ResolvedProject } from "@/content/projects";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Proje indeksi — hover önizlemeli editoryal liste

   Kart ızgarası her projeye eşit ağırlık verir ve her sektörde aynı
   görünür. Mimarlık ve peyzaj stüdyoları bunun yerine numaralı bir
   indeks kullanır: isim büyük, görsel imleci takip eder. Sayfa
   sakinleşir, tipografi öne çıkar ve liste kaç proje olursa olsun
   dağılmaz.

   Erişilebilirlik: önizleme yalnızca imleçle çalışan bir süs değildir —
   klavyeyle odaklanınca da açılır. İşaret cihazı olmayan (dokunmatik)
   ekranlarda satır içi küçük görsele döner, çünkü orada "hover" yoktur.
   ------------------------------------------------------------------ */
export function ProjectIndex({
  projects,
  totalCount,
}: {
  projects: ResolvedProject[];
  /** Arşivdeki toplam proje sayısı — listede yalnızca seçilenler görünür. */
  totalCount: number;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const frame = useRef<number | null>(null);

  /* İmleç konumu her piksel hareketinde değil, kare başına bir kez
     güncellenir; aksi hâlde state güncellemesi ana iş parçacığını boğar. */
  const handleMove = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY, currentTarget } = event;
    const box = currentTarget.getBoundingClientRect();
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      setPointer({ x: clientX - box.left, y: clientY - box.top });
    });
  }, []);

  const activeProject = active !== null ? projects[active] : null;

  return (
    <section data-tone="dark" className="bg-forest-950 py-24 md:py-32">
      <Container size="wide">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-sand-200/15 pb-8">
          <div>
            <p className="eyebrow mb-5">Seçili işler</p>
            <h2 className="text-4xl text-sand-100 md:text-5xl">
              Proje indeksi
            </h2>
          </div>
          <Link
            href="/projeler/"
            className="group inline-flex items-center gap-2 text-[0.9375rem] text-sand-100"
          >
            <span className="border-b border-brass-400/40 pb-0.5 transition-colors duration-300 group-hover:border-brass-400">
              Tüm projeler ({totalCount})
            </span>
            <span
              aria-hidden="true"
              className="text-brass-400 transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        {/* Liste + imleci takip eden önizleme */}
        <div
          className="relative"
          onMouseMove={handleMove}
          onMouseLeave={() => {
            setActive(null);
            setPointer(null);
          }}
        >
          <ol>
            {projects.map((project, index) => (
              <li key={project.slug}>
                <Link
                  href={`/projeler/${project.slug}/`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  className={cn(
                    "group grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-3",
                    "border-b border-sand-200/12 py-8 transition-colors duration-500",
                    "md:grid-cols-[4rem_1fr_auto] md:gap-x-10 md:py-11",
                    "hover:border-sand-200/35",
                  )}
                >
                  <span className="font-[family-name:var(--font-playfair)] text-sm tabular-nums text-brass-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={cn(
                      "font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.1] text-sand-100",
                      "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      "md:group-hover:translate-x-3",
                    )}
                  >
                    {project.title}
                  </span>

                  <span className="col-start-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-sage-300 md:col-start-3 md:justify-end">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="text-sage-600">
                      ·
                    </span>
                    <span>{project.location}</span>
                    <span aria-hidden="true" className="text-sage-600">
                      ·
                    </span>
                    <span className="tabular-nums">{project.year}</span>
                  </span>

                  {/* Dokunmatik ekranlarda hover yoktur: satır içi görsel */}
                  <span className="col-span-2 mt-2 block aspect-[16/9] overflow-hidden md:hidden">
                    <ResolvedImage
                      resolvedSrc={project.resolvedImage}
                      previewSrc={project.preview.small}
                      scene={project.scene}
                      sceneUid={`idx-sm-${project.slug}`}
                      alt={project.imageAlt}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          {/* İmleci takip eden önizleme — yalnızca işaret cihazı olan
              ekranlarda ve hareket tercihine saygılı biçimde. */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-0 top-0 hidden w-[28rem] max-w-[38vw]",
              "motion-safe:md:block",
              "transition-opacity duration-500",
              activeProject && pointer ? "opacity-100" : "opacity-0",
            )}
            style={
              pointer
                ? {
                    transform: `translate3d(${pointer.x - 224}px, ${pointer.y - 150}px, 0)`,
                  }
                : undefined
            }
          >
            <div className="aspect-[4/3] overflow-hidden shadow-2xl shadow-black/50">
              {activeProject ? (
                <ResolvedImage
                  resolvedSrc={activeProject.resolvedImage}
                  previewSrc={activeProject.preview.small}
                  scene={activeProject.scene}
                  sceneUid={`idx-${activeProject.slug}`}
                  alt=""
                />
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
