"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { codeSnippet } from "@/data/site";
import { introDelay } from "./IntroLoader";

type Token = { text: string; cls: string };

/** Tiny highlighter for the hero snippet: keywords, strings, booleans, keys, punctuation. */
function tokenize(src: string): Token[] {
  const re = /(\bconst\b)|("[^"\n]*"?)|(\btrue\b|\bfalse\b)|([A-Za-z_]\w*)(?=\s*:)|([{}[\](),;:=])|(\s+)|([^\s{}[\](),;:="]+)/g;
  const out: Token[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[1]) out.push({ text: m[1], cls: "text-accent-soft" });
    else if (m[2]) out.push({ text: m[2], cls: "text-secondary" });
    else if (m[3]) out.push({ text: m[3], cls: "text-accent-soft" });
    else if (m[4]) out.push({ text: m[4], cls: "text-foreground" });
    else if (m[5]) out.push({ text: m[5], cls: "text-muted" });
    else out.push({ text: m[0], cls: "text-foreground" });
  }
  return out;
}

export function CodeWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const total = codeSnippet.length;
  const shown = reduce ? total : count;

  useEffect(() => {
    if (!inView || reduce) return;
    let i = 0;
    let timer: number;
    const step = () => {
      i += 1;
      setCount(i);
      if (i < total) timer = window.setTimeout(step, codeSnippet[i - 1] === "\n" ? 140 : 28);
    };
    timer = window.setTimeout(step, introDelay() * 1000 + 200); // start after the intro loader
    return () => window.clearTimeout(timer);
  }, [inView, reduce, total]);

  const tokens = tokenize(codeSnippet.slice(0, shown));
  const lineCount = codeSnippet.split("\n").length;

  return (
    <div
      ref={ref}
      className="w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-3 rounded-full bg-accent" aria-hidden="true" />
        <span className="size-3 rounded-full bg-border" aria-hidden="true" />
        <span className="size-3 rounded-full bg-border" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs text-muted">nour.ts</span>
      </div>
      <div className="flex gap-4 overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-sm sm:leading-7">
        <div className="select-none text-right text-muted/50" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="min-w-0 flex-1 whitespace-pre" aria-label="TypeScript object describing Nour">
          <code>
            {tokens.map((t, i) => (
              <span key={i} className={t.cls}>
                {t.text}
              </span>
            ))}
            <span className="caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-accent-soft" aria-hidden="true" />
          </code>
        </pre>
      </div>
    </div>
  );
}
