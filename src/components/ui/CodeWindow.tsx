"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { codeSnippet } from "@/data/site";
import { introDelay } from "./introDelay";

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

/** Splits a token stream into one token array per source line. */
function splitLines(tokens: Token[]): Token[][] {
  const lines: Token[][] = [[]];
  for (const t of tokens) {
    t.text.split("\n").forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ text: part, cls: t.cls });
    });
  }
  return lines;
}

function renderTokens(tokens: Token[]) {
  return tokens.map((t, i) => (
    <span key={i} className={t.cls}>
      {t.text}
    </span>
  ));
}

// The finished snippet never changes, so it's processed once, not on every keystroke.
const fullLines = splitLines(tokenize(codeSnippet));

/** Typing speed in milliseconds. */
const CHAR_MS = 15;
const NEWLINE_MS = 80;

export function CodeWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const total = codeSnippet.length;

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    let timer: number;
    // Reduced motion shows everything at once. It's set here, after hydration,
    // because the server can't know the preference and the first render must match.
    if (reduce) {
      timer = window.setTimeout(() => setCount(total), 0);
      return () => window.clearTimeout(timer);
    }
    const step = () => {
      i += 1;
      setCount(i);
      if (i < total) timer = window.setTimeout(step, codeSnippet[i - 1] === "\n" ? NEWLINE_MS : CHAR_MS);
    };
    timer = window.setTimeout(step, introDelay() * 1000 + 200); // start after the intro loader
    return () => window.clearTimeout(timer);
  }, [inView, reduce, total]);

  const typedLines = splitLines(tokenize(codeSnippet.slice(0, count)));
  const caretLine = typedLines.length - 1;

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
      {/* One row per line so line numbers stay aligned when long lines wrap on
          small screens. Each row holds an invisible copy of the full line to
          reserve its final height, so the box doesn't grow while typing. */}
      {/* Without JavaScript nothing gets typed, so show the full copy instead. */}
      <noscript>
        <style>{`.code-full{visibility:visible}.caret{display:none}`}</style>
      </noscript>
      <pre
        className="p-5 font-mono text-[12.5px] leading-6 sm:text-sm sm:leading-7"
        aria-label="TypeScript object describing Nour"
      >
        <code className="grid grid-cols-[auto_1fr] gap-x-4">
          {fullLines.map((full, i) => (
            <Fragment key={i}>
              <span className="select-none text-right text-muted/50" aria-hidden="true">
                {i + 1}
              </span>
              <span className="grid min-w-0 whitespace-pre-wrap break-words pl-[4ch] -indent-[4ch]">
                <span className="code-full invisible [grid-area:1/1]" aria-hidden="true">
                  {renderTokens(full)}
                </span>
                <span className="[grid-area:1/1]">
                  {renderTokens(typedLines[i] ?? [])}
                  {i === caretLine && (
                    <span
                      className="caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-accent-soft"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </span>
            </Fragment>
          ))}
        </code>
      </pre>
    </div>
  );
}
