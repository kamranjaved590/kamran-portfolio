import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/brand-icons";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Kamran Javed`,
    description: project.description,
    openGraph: { title: project.title, description: project.description, type: "article" },
  };
}

function CaseSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="card-premium min-w-0 rounded-[1.75rem] border border-white/10 bg-card p-5 sm:p-8">
        <h2 className="font-display text-xl font-bold text-foreground">{title}</h2>
        <div className="mt-3 break-words leading-relaxed text-muted-foreground">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="relative overflow-x-clip pb-16 pt-24 sm:pb-20 sm:pt-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to Projects
        </Link>

        <Reveal className="mt-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Project {project.number} · {project.category}
          </p>
          <h1 className="mt-3 max-w-3xl break-words font-display text-[clamp(1.9rem,7.5vw,3.2rem)] font-bold uppercase leading-[1.05] tracking-tight text-foreground">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 min-[560px]:flex-row min-[560px]:flex-wrap [&>*]:w-full min-[560px]:[&>*]:w-auto">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "lg" })}
              >
                <ExternalLink aria-hidden /> View Live Project
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Live link coming soon"
                className={cn(buttonVariants({ size: "lg" }), "cursor-not-allowed opacity-55")}
              >
                <ExternalLink aria-hidden /> Live Link Coming Soon
              </span>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <GithubIcon className="h-4 w-4" /> GitHub Repository
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="card-premium group mt-10 overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl">
          <ProjectVisual project={project} large />
        </Reveal>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Interface preview placeholder — real screenshots will be added here.
        </p>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-2 [&>*]:min-w-0">
          <CaseSection title="Project Overview">
            <p>{project.overview}</p>
          </CaseSection>
          <CaseSection title="Problem Statement">
            <p>{project.problem}</p>
          </CaseSection>
          <CaseSection title="Objectives">
            <ul className="space-y-2">
              {project.objectives.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#22e584]" aria-hidden /> {item}
                </li>
              ))}
            </ul>
          </CaseSection>
          <CaseSection title="My Role & Responsibilities">
            <ul className="space-y-2">
              {project.role.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#22e584]" aria-hidden /> {item}
                </li>
              ))}
            </ul>
          </CaseSection>
          <CaseSection title="Main Features">
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#22e584]" aria-hidden /> {feature}
                </li>
              ))}
            </ul>
          </CaseSection>
          <CaseSection title="Challenges & Solutions">
            <div className="space-y-5">
              {project.challenges.map((item) => (
                <div key={item.challenge}>
                  <p className="font-semibold text-foreground">{item.challenge}</p>
                  <p className="mt-1">{item.solution}</p>
                </div>
              ))}
            </div>
          </CaseSection>
        </div>

        <Reveal className="mt-12">
          <Link
            href={`/projects/${next.slug}`}
            className="card-premium group flex items-center justify-between gap-4 rounded-[1.75rem] border border-white/10 bg-card p-5 sm:p-8"
          >
            <span className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Next Project
              </span>
              <span className="mt-1.5 block break-words text-lg font-bold text-foreground sm:text-xl">{next.title}</span>
            </span>
            <span className="flex h-11 w-11 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-[#ff2d55] text-white shadow-lg shadow-emerald-600/25 transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" aria-hidden />
            </span>
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
