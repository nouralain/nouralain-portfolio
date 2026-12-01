import type { CSSProperties } from "react";
import { site } from "@/data/site";

const letters = [...site.shortName.toUpperCase().split(""), "."];

/**
 * Full-screen intro: the name rises in letter by letter, then the panel slides
 * up. It's pure CSS (globals.css), so it leaves on time even if JavaScript is
 * slow or fails. The inline script in the root layout sets `data-intro-seen` on
 * <html> before paint for repeat visits, which hides the loader.
 */
export function IntroLoader() {
  return (
    <div
      data-intro-loader
      className="intro-loader fixed inset-0 z-[100] flex items-center justify-center border-b border-border bg-background text-foreground"
      aria-hidden="true"
    >
      <div className="flex overflow-hidden px-4 text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
        {letters.map((ch, i) => (
          <span
            key={i}
            style={{ "--i": i } as CSSProperties}
            className={`intro-letter inline-block whitespace-pre ${i === letters.length - 1 ? "text-accent-soft" : ""}`}
          >
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}
