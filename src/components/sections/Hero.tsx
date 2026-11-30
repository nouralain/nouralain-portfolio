"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiArrowDown, FiDownload, FiPhoneCall } from "react-icons/fi";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { introDelay } from "@/components/ui/IntroLoader";
import { TechIcon } from "@/components/ui/TechIcon";
import { hero, site } from "@/data/site";

export function Hero() {
  const reduce = useReducedMotion();
  const base = introDelay();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: base + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate px-4 pb-20 pt-32 sm:px-6 md:pt-40 lg:pb-28">
      <HeroBackground />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            {...item(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground"
          >
            <span className="relative flex size-2">
              <span className="ping-dot absolute inline-flex size-full rounded-full bg-accent" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {hero.badge}
          </motion.p>

          <motion.h1
            {...item(1)}
            id="hero-heading"
            className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.2rem]"
          >
            {hero.headlineStart} <span className="serif-accent text-[1.1em]">{hero.headlineAccent}</span>, {hero.headlineEnd}
          </motion.h1>

          <motion.p {...item(2)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Hi, I&apos;m <span className="font-medium text-foreground">{site.shortName}</span>. {hero.intro}
          </motion.p>

          <motion.div {...item(3)} className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Let's book a call")}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
            >
              <FiPhoneCall className="size-4" aria-hidden="true" /> Book a call
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent"
            >
              View projects <FiArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-foreground underline-offset-4 hover:text-accent-soft hover:underline"
            >
              <FiDownload className="size-4" aria-hidden="true" /> Download CV
            </a>
          </motion.div>

          <motion.ul {...item(4)} className="mt-12 flex flex-wrap items-center gap-5 text-muted" aria-label="Core stack">
            {hero.coreStack.map((t) => (
              <li key={t} title={t} className="transition-colors hover:text-foreground">
                <TechIcon name={t} className="size-6" />
                <span className="sr-only">{t}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: base + 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <CodeWindow />
        </motion.div>
      </div>
    </section>
  );
}
