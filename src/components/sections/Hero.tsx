import type { CSSProperties } from "react";
import { FiArrowDown, FiDownload, FiPhoneCall } from "react-icons/fi";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { TechIcon } from "@/components/ui/TechIcon";
import { hero, site } from "@/data/site";

/** Position in the hero's staggered entrance. */
const step = (i: number) => ({ "--step": i }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate px-4 pb-20 pt-32 sm:px-6 md:pt-40 lg:pb-28">
      <HeroBackground />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p
            style={step(0)}
            className="hero-rise mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground"
          >
            <span className="relative flex size-2">
              <span className="ping-dot absolute inline-flex size-full rounded-full bg-accent" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {hero.badge}
          </p>

          <h1
            style={step(1)}
            id="hero-heading"
            className="hero-slide text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.2rem]"
          >
            {hero.headlineStart} <span className="serif-accent text-[1.1em]">{hero.headlineAccent}</span>, {hero.headlineEnd}
          </h1>

          <p style={step(2)} className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Hi, I&apos;m <span className="font-medium text-foreground">{site.shortName}</span>. {hero.intro}
          </p>

          <div style={step(3)} className="hero-rise mt-9 flex flex-wrap gap-3">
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
          </div>

          <ul style={step(4)} className="hero-rise mt-12 flex flex-wrap items-center gap-5 text-muted" aria-label="Core stack">
            {hero.coreStack.map((t) => (
              <li key={t} title={t} className="transition-colors hover:text-foreground">
                <TechIcon name={t} className="size-6" />
                <span className="sr-only">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={step(1)} className="hero-rise min-w-0">
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
