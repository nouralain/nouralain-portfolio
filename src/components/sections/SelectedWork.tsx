"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

const PREVIEW_W = 400;
const PREVIEW_H = 250;

export function SelectedWork() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const onMove = (e: React.MouseEvent) => {
    x.set(e.clientX - PREVIEW_W / 2);
    y.set(e.clientY - PREVIEW_H - 24);
  };

  return (
    <section id="work" aria-labelledby="work-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="work-heading" eyebrow="Selected work" title="Things I've" accent="built" />

        <ul className="border-t border-border" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.04} className="group relative border-b border-border">
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(null)}
                className="flex items-start gap-4 py-8 pr-12 transition-colors sm:gap-8 md:py-10"
                aria-label={`${p.title}: open live demo in a new tab`}
              >
                <span className="pt-2 font-mono text-sm text-accent-soft sm:pt-3 md:pt-4">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-3xl font-bold tracking-tight text-foreground transition-all duration-500 group-hover:translate-x-2 group-hover:text-accent-soft sm:text-5xl md:text-6xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-wider text-secondary" aria-label="Tech stack">
                    {p.tags.map((t, ti) => (
                      <li key={t} className="flex items-center gap-3">
                        {ti > 0 && <span className="size-1 rounded-full bg-border" aria-hidden="true" />}
                        {t}
                      </li>
                    ))}
                  </ul>

                  {/* Touch devices: no hover preview, so show a thumbnail. */}
                  <div className="relative mt-5 aspect-[16/10] w-full max-w-sm overflow-hidden rounded-xl border border-border [@media(hover:hover)]:hidden">
                    <Image
                      src={`/projects/${p.slug}.webp`}
                      alt={`Screenshot of ${p.title}`}
                      fill
                      sizes="(max-width: 640px) 90vw, 384px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <FiArrowUpRight
                  className="absolute right-0 top-9 size-7 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-soft md:top-12 md:size-9"
                  aria-hidden="true"
                />
              </a>
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title} source code on GitHub`}
                  className="absolute bottom-8 right-0 grid size-9 place-items-center rounded-full border border-border bg-surface text-muted transition-colors hover:text-foreground md:bottom-10"
                >
                  <FiGithub className="size-4" />
                </a>
              )}
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Floating preview that follows the cursor (hover-capable devices only). */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden [@media(hover:hover)]:block"
        style={{ x: sx, y: sy, width: PREVIEW_W, height: PREVIEW_H }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative size-full overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            >
              {projects.map((p, i) => (
                <Image
                  key={p.slug}
                  src={`/projects/${p.slug}.webp`}
                  alt=""
                  fill
                  sizes={`${PREVIEW_W}px`}
                  className={`object-cover object-top transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
