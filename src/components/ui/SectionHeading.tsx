import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  id?: string;
};

/** Small numbered label + large heading with an optional serif-italic accent word. */
export function SectionHeading({ eyebrow, title, accent, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
        {title} {accent && <span className="serif-accent">{accent}</span>}
      </h2>
    </Reveal>
  );
}
