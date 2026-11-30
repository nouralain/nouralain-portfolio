import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const socials = [
  { label: "GitHub", href: site.github, Icon: FiGithub },
  { label: "LinkedIn", href: site.linkedin, Icon: FiLinkedin },
  { label: "Email", href: `mailto:${site.email}`, Icon: FiMail },
];

export function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="px-4 pb-10 pt-24 sm:px-6 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Contact
          </p>
          <h2 id="contact-heading" className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Have a project <span className="serif-accent">in mind?</span>
          </h2>
          <a
            href={`mailto:${site.email}`}
            className="group mt-10 inline-flex max-w-full items-center gap-3 break-all text-xl font-medium text-foreground underline decoration-border decoration-2 underline-offset-8 transition-colors hover:text-accent-soft hover:decoration-accent sm:text-3xl md:text-4xl"
          >
            {site.email}
            <FiArrowUpRight className="size-7 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-24 flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            © <CopyrightYear /> {site.name}. Built with Next.js.
          </p>
          <ul className="flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:text-accent-soft"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

/** Cached at build time (redeploys refresh it), which keeps the page fully static. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
