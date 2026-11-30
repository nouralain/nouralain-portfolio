"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

/** Self-contained: remove this component (and its import in page.tsx) to drop the section. */
export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="experience-heading" eyebrow="Experience" title="Where I've" accent="worked" />

        <div className="relative ml-2 md:ml-4">
          {/* track + progress fill */}
          <span className="absolute left-0 top-2 h-[calc(100%-0.5rem)] w-px bg-border" aria-hidden="true" />
          <motion.span
            className="absolute left-0 top-2 h-[calc(100%-0.5rem)] w-px origin-top bg-accent"
            style={{ scaleY }}
            aria-hidden="true"
          />
        <ol ref={listRef} className="relative space-y-14">

          {experience.map((role) => (
            <Reveal as="li" key={role.company + role.dates} className="relative pl-8 md:pl-12">
              <span
                className="absolute -left-[6px] top-1.5 size-[13px] rounded-full border-[3px] border-background bg-accent"
                aria-hidden="true"
              />
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                {role.dates}
                {role.location && <> · {role.location}</>}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-foreground md:text-2xl">{role.title}</h3>
              <p className="text-accent-soft">{role.company}</p>
              <ul className="mt-4 space-y-2 text-muted">
                {role.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
