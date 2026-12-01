import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";


// On large hover-capable screens each row gets a preview pinned to its right
// that fades in on hover/focus. Touch devices and small screens get an
// always-visible thumbnail instead.
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="work-heading" eyebrow="Selected work" title="Things I've" accent="built" />

        <ul className="border-t border-border">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.04} className="group relative border-b border-border">
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-start gap-4 py-8 pr-12 transition-colors sm:gap-8 md:py-10"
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

                  {/* Touch devices and small screens: always-visible thumbnail. */}
                  <div className="relative mt-5 aspect-[16/10] w-full max-w-sm overflow-hidden rounded-xl border border-border lg:[@media(hover:hover)]:hidden">
                    <Image
                      src={`/projects/${p.slug}.webp`}
                      alt={`Screenshot of ${p.title}`}
                      fill
                      sizes="(max-width: 640px) 90vw, 384px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Fixed preview on the right, as tall as the row; fades in on hover. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-6 right-14 hidden aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface opacity-0 shadow-xl transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-within:opacity-100 md:inset-y-8 lg:[@media(hover:hover)]:block"
                >
                  <Image
                    src={`/projects/${p.slug}.webp`}
                    alt=""
                    fill
                    sizes="280px"
                    className="object-cover object-top"
                  />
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
    </section>
  );
}
