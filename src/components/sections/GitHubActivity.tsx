"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { FiGithub } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

const Placeholder = () => (
  <div className="h-[150px] animate-pulse rounded-xl bg-background" aria-label="Loading contributions" />
);

// Client-only: the calendar reads the current date, which can't be prerendered.
const GitHubCalendar = dynamic(() => import("react-github-calendar").then((m) => m.GitHubCalendar), {
  ssr: false,
  loading: Placeholder,
});

// Burgundy scale comes from CSS variables, so it follows the active theme.
const scale = ["var(--gh-0)", "var(--gh-1)", "var(--gh-2)", "var(--gh-3)", "var(--gh-4)"];

export function GitHubActivity() {
  // The calendar's code and data are only fetched when the visitor gets close.
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px" });

  return (
    <section id="github" aria-labelledby="github-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="github-heading" eyebrow="GitHub" title="Shipping" accent="consistently" />
        <Reveal className="rounded-3xl border border-border bg-surface p-6 md:p-10">
          <div ref={ref} className="overflow-x-auto pb-2 text-muted">
            {near ? (
              <GitHubCalendar
                username={site.githubUsername}
                theme={{ light: scale, dark: scale }}
                colorScheme="light"
                blockSize={12}
                blockMargin={4}
                blockRadius={3}
                fontSize={13}
                errorMessage="Couldn't load the contribution graph right now."
                labels={{ totalCount: "{{count}} contributions in the last year" }}
              />
            ) : (
              <Placeholder />
            )}
          </div>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent-soft"
          >
            <FiGithub className="size-4" aria-hidden="true" /> @{site.githubUsername}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
