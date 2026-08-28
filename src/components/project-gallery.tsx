"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import {
  categories,
  type ProjectCategory,
  type ResolvedProject,
} from "@/content/projects";
import { cn } from "@/lib/utils";

type Filter = ProjectCategory | "Tümü";

/** Filtrelenebilir proje ızgarası.
 *  Araştırma notu: yüksek bütçeli alıcı, kendi proje tipini görene kadar
 *  ikna olmaz — filtre bu yüzden dekoratif değil, dönüşüm aracıdır. */
export function ProjectGallery({
  projects,
}: {
  projects: ResolvedProject[];
}) {
  const [filter, setFilter] = useState<Filter>("Tümü");

  /** Yalnızca gerçekten projesi olan kategorileri göster. */
  const availableFilters = useMemo<Filter[]>(() => {
    const used = new Set(projects.map((project) => project.category));
    return ["Tümü", ...categories.filter((category) => used.has(category))];
  }, [projects]);

  const visible = useMemo(
    () =>
      filter === "Tümü"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter, projects],
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Projeleri kategoriye göre filtrele"
        className="flex flex-wrap gap-2.5"
      >
        {availableFilters.map((option) => {
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-5 py-2.5 text-[0.875rem] transition-all duration-300",
                active
                  ? "border-forest-900 bg-forest-900 text-sand-100"
                  : "border-forest-900/20 text-ink-soft hover:border-forest-900/50 hover:text-forest-900",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-7 text-[0.875rem] text-sage-500">
        {visible.length} proje gösteriliyor
      </p>

      <div className="mt-10 grid gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-14 text-ink-soft">
          Bu kategoride yayımlanmış proje bulunmuyor.
        </p>
      ) : null}
    </div>
  );
}
