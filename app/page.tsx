import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Database,
  Download,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  MonitorSmartphone,
  Palette,
  Rocket,
  Sparkles,
  Wrench,
} from "lucide-react";
import { mainSkills, services, site, skillCategories } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { ProjectsSection } from "@/components/projects-section";
import { Reveal } from "@/components/reveal";
import { RotatingRole } from "@/components/rotating-role";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

const skillIcons = [Code2, Palette, Database, Wrench, Sparkles];
const serviceIcons = [MonitorSmartphone, Code2, LayoutDashboard, Rocket];

function CvButton({ size = "lg" }: { size?: "sm" | "lg" }) {
  if (!site.cvUrl) return null;
  return (
    <a href={site.cvUrl} download className={buttonVariants({ variant: "outline", size })}>
      <Download aria-hidden /> Download My CV
    </a>
  );
}

// Hero — bold name, rotating role, tilted photo card.
// On desktop (lg+) the whole hero fits one screen: min-h-svh, content
// centred below the fixed navbar, compact headline and photo card.
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-14 pt-24 sm:pb-20 sm:pt-28 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pb-10 lg:pt-20">
      {/* Cinematic backdrop: green/red glow orbs, dot grid, scanlines */}
      <div aria-hidden className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_32%,black,transparent)]" />
      <div aria-hidden className="scanlines absolute inset-0 opacity-70 [mask-image:linear-gradient(180deg,black,transparent_75%)]" />
      <div aria-hidden className="animate-orb absolute -top-36 left-[6%] h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl" />
      <div aria-hidden className="animate-orb absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-[#ff2d55]/25 blur-3xl [animation-delay:2.5s]" />
      <div aria-hidden className="absolute bottom-0 left-1/2 h-px w-[92%] -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:px-8">
        <div className="min-w-0">
          <Reveal>
            <span className="glass inline-flex max-w-full items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium text-neutral-200">
              <span aria-hidden className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-[#22e584]" />
              <span className="min-w-0">{site.availability}</span>
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground lg:mt-5">
              Hi, I&apos;m
            </p>
            <h1 className="mt-2 font-display font-bold uppercase leading-[0.9] tracking-tight">
              <span className="chromatic-text block text-[clamp(2.75rem,12vw,4rem)] text-white lg:text-[clamp(3.25rem,5vw,4.25rem)]" data-text="Kamran">
                Kamran
              </span>
              <span className="text-outline-green block text-[clamp(2.75rem,12vw,4rem)] lg:text-[clamp(3.25rem,5vw,4.25rem)]">
                Javed
              </span>
            </h1>
            <p className="mt-5 text-lg sm:text-2xl lg:mt-4 lg:text-xl xl:text-2xl">
              <RotatingRole />
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground sm:text-lg lg:mt-3 lg:text-base xl:text-[17px]">
              I build modern, responsive web experiences with{" "}
              <strong className="font-semibold text-foreground">React.js</strong> and{" "}
              <strong className="font-semibold text-foreground">Next.js</strong> — clean code,
              reusable components, and interfaces that feel fast on every device.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-7 flex flex-col gap-3 lg:mt-6 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center [&>*]:w-full min-[480px]:[&>*]:w-auto">
              <Link href="#projects" className={buttonVariants({ size: "lg" })}>
                View My Projects <ArrowRight aria-hidden />
              </Link>
              <CvButton />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground lg:mt-4">
              <span className="flex min-h-11 items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" aria-hidden /> {site.location}
              </span>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-1.5 font-medium transition-colors hover:text-primary"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GithubIcon className="h-4.5 w-4.5" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-1.5 font-medium transition-colors hover:text-[#ff5c7a]"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedinIcon className="h-4.5 w-4.5" /> LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-1.5 font-medium transition-colors hover:text-primary"
                aria-label="Chat on WhatsApp (opens in a new tab)"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Tilted photo card with chromatic glow frame */}
        <Reveal delay={0.12} className="relative mx-auto w-full min-w-0 max-w-[21rem] sm:max-w-sm lg:mx-0 lg:max-w-[21rem] lg:justify-self-end">
          <div aria-hidden className="absolute -inset-4 rotate-3 rounded-[2.2rem] bg-gradient-to-br from-emerald-500/40 via-transparent to-[#ff2d55]/40 blur-2xl" />
          <div className="group relative rotate-2 transition-transform duration-500 ease-out hover:rotate-0">
            <div className="glass relative overflow-hidden rounded-[1.9rem] p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
              {site.photoUrl ? (
                <Image
                  src={site.photoUrl}
                  alt={`Portrait of ${site.name}`}
                  width={640}
                  height={760}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 336px, 384px"
                  quality={70}
                  className="aspect-[4/4.1] w-full rounded-[1.5rem] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:aspect-[4/4.4] lg:aspect-[4/3.95]"
                />
              ) : null}
              <span aria-hidden className="animate-float-slow absolute left-5 top-5 rounded-full border border-white/30 bg-black/55 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                React.js
              </span>
              <span aria-hidden className="animate-float-slower absolute right-5 top-20 rounded-full border border-white/30 bg-black/55 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                Next.js
              </span>
              <div className="flex items-center justify-between gap-3 px-4 py-3.5 text-[13px] leading-snug sm:px-5 sm:text-sm lg:py-3">
                <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                  <Briefcase className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span className="min-w-0">{site.goal}</span>
                </span>
                <span aria-hidden className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff5c7a] min-[420px]:block">
                  Lahore, PK
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-12 flex justify-center sm:mt-14 lg:absolute lg:bottom-4 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
        <Link
          href="#about"
          className="flex min-h-11 flex-col items-center gap-1 text-[11px] font-bold uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-primary"
          aria-label="Scroll down to About section"
        >
          Scroll
          <ArrowDown className="animate-scroll-cue h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

// Scrolling skills strip
function Marquee() {
  const items = [...mainSkills, "Responsive Design", "REST APIs", "shadcn/ui"];
  const renderRow = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center whitespace-nowrap">
          <span className="px-5 font-display text-lg font-bold uppercase tracking-wide text-neutral-300 sm:text-xl">
            {item}
          </span>
          <span aria-hidden className="h-2 w-2 rotate-45 bg-gradient-to-br from-[#22e584] to-[#ff2d55] shadow-[0_0_10px_rgba(34,229,132,0.8)]" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black/50 py-4">
      <div className="marquee-mask">
        <div className="animate-marquee flex w-max">
          {renderRow(false)}
          {renderRow(true)}
        </div>
      </div>
    </div>
  );
}

// Manifesto — big lines that reveal on scroll
function Manifesto() {
  const lines: React.ReactNode[] = [
    <>I don&apos;t just build pages.</>,
    <>
      I build <span className="bg-gradient-to-r from-[#22e584] to-emerald-300 bg-clip-text text-transparent">interfaces</span>
    </>,
    <>
      people <span className="text-outline">actually</span> enjoy
    </>,
    <>
      using — <span className="bg-gradient-to-r from-[#ff2d55] to-rose-300 bg-clip-text text-transparent">fast, clean,</span>
    </>,
    <>and made to be remembered.</>,
  ];
  return (
    <section aria-label="Manifesto" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div aria-hidden className="animate-orb absolute left-[-8rem] top-1/3 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
      <div aria-hidden className="animate-orb absolute bottom-0 right-[-6rem] h-72 w-72 rounded-full bg-[#ff2d55]/15 blur-3xl [animation-delay:4s]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="text-[#ff2d55]">●</span> The idea
          </p>
        </Reveal>
        <div className="font-display text-[clamp(1.9rem,5.5vw,3.6rem)] font-bold uppercase leading-[1.08] tracking-tight text-white">
          {lines.map((line, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <p>{line}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// About — story, strengths and education
function About() {
  const points = [
    {
      icon: GraduationCap,
      title: "Software Engineering Background",
      text: "A BS in Software Engineering gives me strong foundations in programming, problem-solving and software design.",
    },
    {
      icon: Layers,
      title: "React & Next.js Focus",
      text: "I build responsive websites and web applications with reusable components and clean, maintainable code.",
    },
    {
      icon: Rocket,
      title: "Continuous Growth",
      text: "I keep learning modern frontend practices and apply them in real projects, from dashboards to business websites.",
    },
  ];

  return (
    <section id="about" className="relative pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title={
            <>
              Software Engineer,
              <span className="block bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text text-transparent">
                Frontend at Heart
              </span>
            </>
          }
        />
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <Reveal className="min-w-0 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              I am a Software Engineer from {site.location} with a strong interest in Frontend
              Development. Over the past 7–9 months, I have gained practical experience through
              hands-on project development and continuous learning. I have built responsive websites and web
              applications — including an AI-powered employee management system built as a
              final-year team project, a bilingual business website, a restaurant POS frontend
              demo, and a travel landing page.
            </p>
            <p>
              My focus is <strong className="font-semibold text-foreground">React.js</strong> and{" "}
              <strong className="font-semibold text-foreground">Next.js</strong>, supported by
              TypeScript and Tailwind CSS. I enjoy solving problems, writing maintainable code,
              and turning designs into fast, user-friendly interfaces that work smoothly on every
              device.
            </p>
            <p>
              I am now looking for a{" "}
              <strong className="font-semibold text-foreground">{site.goal}</strong> role where I
              can contribute to a real product team and keep growing as a developer. I am also
              open to freelance projects.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"].map((tech) => (
                <Badge key={tech} className="px-3.5 py-1.5 text-[13px]">{tech}</Badge>
              ))}
            </div>
          </Reveal>

          <div className="space-y-4">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <div className="card-premium group flex gap-4 rounded-[1.5rem] border border-white/10 bg-card p-5 sm:p-6">
                  <span className="icon-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/30 to-[#ff2d55]/30 text-primary ring-1 ring-emerald-400/30">
                    <point.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-foreground">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.24}>
              <div className="card-premium rounded-[1.5rem] border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-[#ff2d55]/15 p-5 sm:p-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  <GraduationCap className="h-4 w-4" aria-hidden /> Education
                </p>
                <p className="mt-2.5 font-display text-lg font-bold text-foreground">{site.education.degree}</p>
                <p className="text-sm text-muted-foreground">
                  {site.education.university} · {site.education.location}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// Services — honest frontend services
function Services() {
  return (
    <section id="services" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div aria-hidden className="absolute right-[-10rem] top-0 h-96 w-96 rounded-full bg-[#ff2d55]/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title={
            <>
              What I can
              <span className="block bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text text-transparent">
                build for you
              </span>
            </>
          }
          description="Honest frontend services, based on the work in my projects below — no inflated promises, just clean, responsive interfaces."
        />
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {services.map((service, i) => {
            const Icon = serviceIcons[i % serviceIcons.length];
            return (
              <Reveal key={service.title} delay={i * 0.08} className="h-full">
                <article className="card-premium group flex h-full min-w-0 flex-col rounded-[1.75rem] border border-white/10 bg-card p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="icon-tile flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-[#ff2d55] p-3.5 text-white ring-1 ring-white/25">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span aria-hidden className="text-outline font-display text-5xl font-bold leading-none opacity-70">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                    {service.points.map((point) => (
                      <li key={point} className="flex min-w-0 items-start gap-2.5 text-sm text-neutral-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22e584]" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Skills — main skills first, then categories
function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div aria-hidden className="absolute left-[-10rem] top-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Technical Skills"
          title={
            <>
              Tools I
              <span className="block bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text text-transparent">
                build with
              </span>
            </>
          }
          description="A practical frontend toolkit, applied across real projects — from HR dashboards to bilingual business websites."
        />

        {/* Main skills — large numbered chips in Kamran's order */}
        <Reveal>
          <ol className="mb-10 flex flex-wrap gap-2.5 sm:mb-12 sm:gap-3" aria-label="Main skills">
            {mainSkills.map((skill, i) => (
              <li key={skill}>
                <span className="glass group inline-flex items-center gap-2.5 rounded-full py-2.5 pl-4 pr-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-[0_0_28px_-8px_rgba(34,229,132,0.9)]">
                  <span aria-hidden className="font-mono text-[11px] font-bold text-[#ff2d55]">
                    0{i + 1}
                  </span>
                  <span className="font-display text-base font-bold text-white sm:text-lg">{skill}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = skillIcons[i % skillIcons.length];
            return (
              <Reveal
                key={category.title}
                delay={i * 0.07}
                className={cn(
                  "h-full",
                  i === 0 && "sm:col-span-2 lg:col-span-1",
                  i === skillCategories.length - 1 && "lg:col-span-2",
                )}
              >
                <article className="card-premium group h-full min-w-0 rounded-[1.75rem] border border-white/10 bg-card p-6">
                  <span className="icon-tile flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-[#ff2d55] text-white ring-1 ring-white/25">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">{category.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${category.title} skills`}>
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <Badge>{skill}</Badge>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Projects — filterable project cards
function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div aria-hidden className="absolute right-[-8rem] top-40 h-96 w-96 rounded-full bg-[#ff2d55]/10 blur-3xl" />
      <div aria-hidden className="absolute bottom-0 left-[-8rem] h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Featured Projects"
          title={
            <>
              Real projects,
              <span className="block bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text text-transparent">
                real skills
              </span>
            </>
          }
          description="Selected work that shows how I design and build modern web experiences. Open a project to read the full case study."
        />
        <ProjectsSection />
      </div>
    </section>
  );
}

// Experience & education timeline
function Experience() {
  const items = [
    {
      icon: Briefcase,
      period: "Practical Experience",
      title: "Frontend Development",
      subtitle: site.experience,
      points: [
        "Built responsive web applications with React.js and Next.js",
        "API integration and reusable component architecture",
        "Dashboards, business websites and bilingual (English/Urdu) interfaces",
      ],
    },
    {
      icon: GraduationCap,
      period: "Education",
      title: site.education.degree,
      subtitle: `${site.education.university} · ${site.education.location}`,
      points: [
        "Software engineering foundations: programming, data structures and software design",
        "Final focus on modern web development and frontend technologies",
      ],
    },
  ];

  return (
    <section id="experience" className="relative pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Experience & Education"
          title={
            <>
              My journey
              <span className="block bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text text-transparent">
                so far
              </span>
            </>
          }
          description="Honest experience: hands-on project development and learning, building toward a professional frontend role."
        />
        <ol className="relative max-w-5xl space-y-6 sm:space-y-8">
          <span aria-hidden className="absolute bottom-6 left-5 top-6 w-px bg-gradient-to-b from-[#22e584]/60 via-white/15 to-[#ff2d55]/60 sm:left-6" />
          {items.map((item, i) => (
            <li key={item.title} className="relative flex gap-3.5 sm:gap-5">
              <span className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-[#ff2d55] text-white shadow-[0_0_24px_-6px_rgba(34,229,132,0.9)] ring-4 ring-background sm:h-12 sm:w-12">
                <item.icon className="h-4.5 w-4.5" aria-hidden />
              </span>
              <Reveal delay={i * 0.1} className="min-w-0 flex-1">
                <article className="card-premium min-w-0 rounded-[1.75rem] border border-white/10 bg-card p-5 sm:p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{item.subtitle}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {item.points.map((point) => (
                      <li key={point} className="flex min-w-0 gap-2.5">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#22e584] to-[#ff2d55]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// GitHub & LinkedIn cards
function Profiles() {
  const cards = [
    {
      icon: <GithubIcon className="h-7 w-7" />,
      title: "GitHub",
      text: "Explore my repositories and see how I build with React.js, Next.js and TypeScript.",
      href: site.github,
      cta: "View GitHub Profile",
    },
    {
      icon: <LinkedinIcon className="h-7 w-7" />,
      title: "LinkedIn",
      text: "Connect with me professionally and follow my journey as a Frontend Developer.",
      href: site.linkedin,
      cta: "Connect on LinkedIn",
    },
  ];

  return (
    <section aria-label="Professional profiles" className="relative pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Find Me Online"
          title={
            <>
              GitHub <span className="text-outline">&amp;</span>{" "}
              <span className="bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text text-transparent">
                LinkedIn
              </span>
            </>
          }
        />
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2 sm:gap-6">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08} className="h-full">
              <article className="card-premium group flex h-full min-w-0 flex-col rounded-[1.75rem] border border-white/10 bg-card p-6 sm:p-8">
                <span className="icon-tile flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/30 to-[#ff2d55]/30 text-white ring-1 ring-emerald-400/30">
                  {card.icon}
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-foreground">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }), "mt-6 w-full min-[480px]:w-auto")}
                  aria-label={`${card.cta} (opens in a new tab)`}
                >
                  {card.cta} <ArrowUpRight aria-hidden />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact — details + form
function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-10">
      <div aria-hidden className="animate-orb absolute left-1/2 top-0 h-72 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s talk
              <span className="block bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text text-transparent">
                about your project
              </span>
            </>
          }
          description="I'm always interested in connecting with developers, recruiters, and companies working on exciting projects and opportunities."
        />
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="h-full min-w-0 space-y-4">
              <div className="card-premium rounded-[1.75rem] border border-white/10 bg-card p-6">
                <p className="flex items-center gap-2.5 font-display font-bold text-foreground">
                  <MapPin className="h-5 w-5 text-primary" aria-hidden /> Location
                </p>
                <p className="mt-1.5 pl-8 text-sm text-muted-foreground">{site.location}</p>
              </div>
              <div className="card-premium rounded-[1.75rem] border border-white/10 bg-card p-6">
                <p className="flex items-center gap-2.5 font-display font-bold text-foreground">
                  <Mail className="h-5 w-5 text-primary" aria-hidden /> Email
                </p>
                {/* No indent on tiny screens, so the email fits on one line at 320px */}
                <p className="mt-1.5 text-sm text-muted-foreground min-[420px]:pl-8">
                  {site.email ? (
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex min-h-11 items-center font-medium text-primary [overflow-wrap:anywhere] hover:underline"
                    >
                      {site.email}
                    </a>
                  ) : (
                    "Professional email coming soon — please use LinkedIn for now."
                  )}
                </p>
              </div>
              <div className="card-premium rounded-[1.75rem] border border-white/10 bg-card p-6">
                <p className="flex items-center gap-2.5 font-display font-bold text-foreground">
                  <Phone className="h-5 w-5 text-primary" aria-hidden /> Mobile / WhatsApp
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 min-[420px]:pl-8">
                  <a href={site.phoneHref} className="inline-flex min-h-11 items-center font-medium text-primary hover:underline">
                    {site.phone}
                  </a>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden /> Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="card-premium rounded-[1.75rem] border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-[#ff2d55]/15 p-6">
                <p className="flex items-center gap-2.5 font-display font-bold text-foreground">
                  <span aria-hidden className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-[#22e584]" />
                  {site.availability}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Looking for a {site.goal} role, and open to freelance projects.
                </p>
                <div className="mt-5 flex flex-col gap-2 min-[480px]:flex-row min-[480px]:flex-wrap [&>*]:w-full min-[480px]:[&>*]:w-auto">
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ size: "sm" })}
                  >
                    <LinkedinIcon className="h-4 w-4" /> LinkedIn
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    <GithubIcon className="h-4 w-4" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card-premium min-w-0 rounded-[1.75rem] border border-white/10 bg-card p-5 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Manifesto />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Experience />
      <Profiles />
      <Contact />
    </>
  );
}
