"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode, type Ref } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
};

/**
 * Fades and slides children up the first time they scroll into view. Content is
 * visible by default: only elements still below the screen are hidden, so
 * nothing disappears if JavaScript is slow or fails.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Comp = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (el.dataset.reveal !== "hidden") {
          // First report: hide only what's entirely below the screen.
          if (entry.boundingClientRect.top > window.innerHeight) el.dataset.reveal = "hidden";
          else observer.disconnect();
        } else if (entry.isIntersecting) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <Comp
      ref={ref as Ref<HTMLDivElement>}
      className={className}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Comp>
  );
}
