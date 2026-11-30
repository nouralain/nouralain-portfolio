import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/site";

export function WhatIDo() {
  return (
    <section id="services" aria-labelledby="services-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="services-heading" eyebrow="What I do" title="How I can" accent="help" />
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="group bg-surface p-8 transition-colors md:p-10">
              <span className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
