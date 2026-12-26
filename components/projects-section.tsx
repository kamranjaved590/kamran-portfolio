"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { projectFilters, projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/brand-icons";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

function ProjectLink({
  url,
  label,
  icon,
}: {
  url: string | null;
  label: string;
  icon: React.ReactNode;
}) {
  if (!url) {
    return (
      <span
        title={`${label} link coming soon`}
        aria-disabled="true"
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "min-w-0 flex-1 cursor-not-allowed opacity-50",
        )}
      >
        {icon} Link Coming Soon
      </span>
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant: "outline", size: "sm" }), "min-w-0 flex-1")}
      aria-label={`${label} (opens in a new tab)`}
    >
      {icon} {label}
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="card-premium group flex h-full min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-card">
        <ProjectVisual project={project} />
        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-7">
          <p className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
            <span className="font-mono text-[#ff2d55]">{project.number}</span>
            <span aria-hidden className="h-px w-6 bg-gradient-to-r from-[#22e584] to-[#ff2d55]" />
            {project.category}
          </p>
          <h3 className="font-display text-[1.35rem] font-bold leading-snug text-foreground sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="mt-4 space-y-1.5" aria-label="Main features">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex min-w-0 items-start gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22e584]" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          {/* Stack full-width on small phones so labels never wrap mid-button */}
          <div className="mt-auto flex flex-col gap-2 pt-7 min-[480px]:flex-row min-[480px]:flex-wrap">
            <ProjectLink
              url={project.liveUrl}
              label="Live Demo"
              icon={<ExternalLink aria-hidden />}
            />
            <ProjectLink
              url={project.githubUrl}
              label="GitHub"
              icon={<GithubIcon className="h-4 w-4" />}
            />
            <Link
              href={`/projects/${project.slug}`}
              className={cn(buttonVariants({ size: "sm" }), "w-full min-[480px]:ml-auto min-[480px]:w-auto")}
              aria-label={`View details of ${project.title}`}
            >
              Case Study <ArrowRight aria-hidden />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.technologies.includes(filter));

  return (
    <>
      <Reveal className="mb-7 sm:mb-8">
        <div role="group" aria-label="Filter projects by technology" className="flex flex-wrap gap-2">
          {projectFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={cn(
                "min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filter === item
                  ? "border-transparent bg-gradient-to-r from-emerald-500 to-[#ff2d55] text-white shadow-[0_14px_34px_-10px_rgba(34,229,132,0.85)] ring-1 ring-white/25"
                  : "glass text-muted-foreground hover:border-emerald-400/60 hover:text-foreground",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-5 sm:gap-7 lg:grid-cols-2">
        {visible.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="py-10 text-muted-foreground">No projects use {filter} yet.</p>
      ) : null}
    </>
  );
}
