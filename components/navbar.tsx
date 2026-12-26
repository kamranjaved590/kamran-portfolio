"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

/** Floating glassy pill navigation. */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const next = window.scrollY > 12;
      if (next !== last) { last = next; setScrolled(next); }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => { if (mq.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => { window.removeEventListener("keydown", onKey); mq.removeEventListener("change", onChange); };
  }, [open]);

  const hrefFor = (href: string) => (pathname === "/" ? href : `/${href}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className={cn(
          "glass mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full py-1.5 pl-2 pr-2 transition-shadow duration-300 sm:h-16 sm:pl-3 sm:pr-3",
          scrolled && "shadow-[0_22px_50px_-18px_rgba(0,0,0,0.9),0_10px_36px_-18px_rgba(34,229,132,0.45)]",
        )}
      >
        <Link href={hrefFor("#home")} className="flex min-h-11 min-w-11 items-center gap-2.5 rounded-full" aria-label={`${site.name} — home`}>
          <Image
            src="/logo.png"
            alt={`${site.name} KJ logo`}
            width={44}
            height={44}
            loading="eager"
            className="h-10 w-10 shrink-0 rounded-full object-cover shadow-[0_0_20px_-4px_rgba(34,229,132,0.9)] ring-1 ring-emerald-400/50 transition-transform duration-300 hover:scale-105 hover:-rotate-3 sm:h-11 sm:w-11"
          />
          {/* Name + title stay visible on mobile too, just a little smaller */}
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[13px] font-bold uppercase tracking-wide text-foreground min-[420px]:text-[15px]">{site.name}</span>
            <span className="block whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.08em] text-primary min-[420px]:text-[11px] min-[420px]:tracking-[0.14em]">{site.title}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === "/" && active === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={hrefFor(link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    // min-h-11 keeps every nav link a 44px touch target
                    "relative inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:text-foreground xl:px-4",
                    isActive
                      ? "bg-gradient-to-r from-emerald-500/25 to-red-500/20 text-foreground shadow-[inset_0_0_0_1px_rgba(34,229,132,0.4),0_0_18px_-6px_rgba(34,229,132,0.8)]"
                      : "text-muted-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          {site.cvUrl ? (
            <a href={site.cvUrl} download className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
              <Download aria-hidden /> Download CV
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground transition-all hover:border-primary/60 hover:text-primary active:scale-95 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="glass glass-solid mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto rounded-[1.75rem] lg:hidden">
          <ul className="space-y-1 p-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={hrefFor(link.href)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center rounded-full px-4 py-3 font-display text-[15px] font-semibold uppercase tracking-wide transition-colors hover:bg-white/10",
                    pathname === "/" && active === link.id
                      ? "bg-gradient-to-r from-emerald-500/25 to-red-500/20 text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {site.cvUrl ? (
              <li className="pt-2 sm:hidden">
                <a href={site.cvUrl} download onClick={() => setOpen(false)} className={cn(buttonVariants({ size: "sm" }), "w-full")}>
                  <Download aria-hidden /> Download CV
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
