import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, site } from "@/data/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <SectionHeading id="about-heading" eyebrow="About me" title="A bit" accent="about me" />
          <Reveal className="space-y-2 text-sm text-muted">
            <p>
              <span className="text-foreground">{site.role}</span>
            </p>
            <p>{site.location}</p>
          </Reveal>
        </div>
        <div className="space-y-6 lg:pt-20">
          {about.map((para, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={i === 0 ? "text-2xl font-medium leading-snug text-foreground md:text-3xl" : "text-lg leading-relaxed text-muted"}>
                {para}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
