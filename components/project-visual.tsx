import Image from "next/image";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Project preview picture shown on the card and the case-study page.
 * The images live in /public/projects/ and match each project's topic:
 * HR dashboard, poultry farm, restaurant POS and travel destinations.
 */
export function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-neutral-950",
        large ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[16/10]",
      )}
    >
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        loading="lazy"
        sizes={large ? "(max-width: 1024px) 100vw, 1024px" : "(max-width: 768px) 100vw, 50vw"}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {/* Soft dark edge at the bottom so the card blends into the page */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
      />
      <span className="absolute left-4 top-4 z-10 rounded-full border border-white/25 bg-black/60 px-3 py-1 font-mono text-[11px] font-semibold text-white shadow-lg backdrop-blur">
        {project.number} / 04
      </span>
    </div>
  );
}
