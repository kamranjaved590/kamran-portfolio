import { Reveal } from "@/components/reveal";

/** Big cinematic section heading: index + eyebrow pill, huge display title. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  index,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  index?: string;
}) {
  return (
    <Reveal className="mb-8 max-w-3xl sm:mb-10">
      <p className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
        {index ? <span className="font-mono text-[#f59e0b]">{index}</span> : null}
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
        {eyebrow}
      </p>
      <h2 className="break-words font-display text-[clamp(2rem,6.5vw,3.4rem)] font-bold uppercase leading-[1.02] tracking-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </Reveal>
  );
}
