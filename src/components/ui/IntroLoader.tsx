"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export const INTRO_KEY = "intro-seen";
const letters = site.shortName.toUpperCase().split("");

/**
 * Full-screen intro: the name animates in letter by letter, then the panel
 * slides up. Shown once per browser session. An inline script in the root
 * layout sets `data-intro-seen` on <html> before paint for repeat visits, and
 * CSS hides the loader in that case so it never flashes.
 */
export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute("data-intro-seen")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with pre-paint script
      setVisible(false);
      return;
    }
    root.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    }, reduce ? 600 : 1900);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence onExitComplete={() => (document.documentElement.style.overflow = "")}>
      {visible && (
        <motion.div
          key="intro"
          data-intro-loader
          className="fixed inset-0 z-[100] flex items-center justify-center border-b border-border bg-background text-foreground"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="flex overflow-hidden px-4 text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.15 + letters.length * 0.06, duration: 0.6 }}
              className="inline-block text-accent-soft"
            >
              .
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Seconds to wait before hero entrance animations, so they play after the intro. */
export function introDelay(): number {
  if (typeof document === "undefined") return 2;
  return document.documentElement.hasAttribute("data-intro-seen") ? 0.1 : 2;
}
