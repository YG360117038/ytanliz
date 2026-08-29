import Link from "next/link";
import { ResolvedImage } from "@/components/ui/image-placeholder";
import type { ResolvedProject } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Saf sunum bileşeni — dosya sistemine dokunmaz, bu yüzden hem sunucu
 *  hem istemci bileşenlerinden (filtrelenebilir galeri) kullanılabilir. */
export function ProjectCard({
  project,
  className,
  size = "default",
}: {
  project: ResolvedProject;
  className?: string;
  size?: "default" | "large";
}) {
  return (
    <Link
      href={`/projeler/${project.slug}/`}
      className={cn("group block", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-forest-900",
          size === "large" ? "aspect-[16/10]" : "aspect-[4/3]",
        )}
      >
        <ResolvedImage
          resolvedSrc={project.resolvedImage}
          previewSrc={project.preview.small}
          scene={project.scene}
          sceneUid={project.slug}
          alt={project.imageAlt}
          imageClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-5 top-5 rounded-full bg-forest-950/60 px-4 py-1.5 text-[0.7rem] uppercase tracking-[0.14em] text-sand-100 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className="pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={cn(
              "text-forest-900",
              size === "large" ? "text-3xl" : "text-2xl",
            )}
          >
            {project.title}
          </h3>
          <span className="shrink-0 text-[0.8125rem] tabular-nums text-sage-700">
            {project.year}
          </span>
        </div>

        <p className="mt-1.5 text-[0.875rem] text-sage-700">
          {project.location} · {project.facts[0]?.value}
        </p>

        <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-ink-soft">
          {project.summary}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-forest-900">
          <span className="border-b border-brass-500/40 pb-0.5 transition-colors duration-300 group-hover:border-brass-500">
            Vaka çalışmasını okuyun
          </span>
          <span
            aria-hidden="true"
            className="text-brass-500 transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
