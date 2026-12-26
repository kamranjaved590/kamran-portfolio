import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";

/** Big cinematic footer CTA + link columns. */
export function Footer() {
  const year = 2026; // plain value: keeps footer a server component (no client JS)
  // "/#section" works from the home page and from project pages alike.
  const hrefFor = (href: string) => `/${href}`;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030403]">
      <div aria-hidden className="scanlines absolute inset-0" />
      <div aria-hidden className="animate-orb absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
      <div aria-hidden className="animate-orb absolute -bottom-24 right-[6%] h-72 w-72 rounded-full bg-[#ff2d55]/20 blur-3xl [animation-delay:3s]" />

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            <span aria-hidden className="animate-pulse-dot h-2 w-2 rounded-full bg-[#22e584]" />
            {site.availability}
          </p>
          <h2 className="mx-auto mt-7 max-w-4xl font-display text-[clamp(2.2rem,7vw,4rem)] font-bold uppercase leading-[1.0] tracking-tight">
            Let&apos;s build
            <span className="block bg-gradient-to-r from-[#22e584] via-emerald-300 to-[#ff2d55] bg-clip-text text-transparent">
              something great
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
            Open to a {site.goal} role and freelance frontend projects. The fastest way to reach
            me is email, WhatsApp or LinkedIn.
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 min-[520px]:flex-row min-[520px]:items-center [&>*]:w-full min-[520px]:[&>*]:w-auto">
            {site.email ? (
              <a href={`mailto:${site.email}`} className={buttonVariants({ size: "lg" })}>
                <Mail aria-hidden /> Email Me <ArrowUpRight aria-hidden />
              </a>
            ) : null}
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <MessageCircle aria-hidden /> WhatsApp Me
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <LinkedinIcon className="h-4 w-4" /> Connect on LinkedIn
            </a>
            {site.cvUrl ? (
              <a href={site.cvUrl} download className={buttonVariants({ variant: "outline", size: "lg" })}>
                <Download aria-hidden /> Download CV
              </a>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt={`${site.name} KJ logo`}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover ring-1 ring-emerald-400/50"
              />
              <div className="leading-tight">
                <p className="font-display text-base font-bold uppercase tracking-wide text-foreground">{site.name}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-primary">{site.subtitle}</p>
              </div>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" aria-hidden /> {site.location}
            </p>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="mt-1 flex min-h-11 min-w-0 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span className="min-w-0 break-all">{site.email}</span>
              </a>
            ) : null}
            <a
              href={site.phoneHref}
              className="mt-1 flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              {site.phone}
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              Chat on WhatsApp
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <p className="mb-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-foreground">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={hrefFor(link.href)}
                    className="flex min-h-11 items-center text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-foreground">
              Connect
            </p>
            <div className="flex gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kamran Javed on GitHub (opens in a new tab)"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:text-primary hover:shadow-[0_0_24px_-6px_rgba(34,229,132,0.9)] active:scale-95"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kamran Javed on LinkedIn (opens in a new tab)"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-[#ff2d55]/60 hover:text-[#ff2d55] hover:shadow-[0_0_24px_-6px_rgba(255,45,85,0.9)] active:scale-95"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className={cn(
                  buttonVariants({ size: "icon" }),
                  "ml-auto rounded-full",
                )}
              >
                <ArrowUp aria-hidden />
              </a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Frontend Developer from Lahore, building modern, responsive web applications with
              React.js and Next.js.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="font-mono text-xs uppercase tracking-[0.18em]">
            Lahore <span aria-hidden className="text-[#22e584]">●</span> Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
