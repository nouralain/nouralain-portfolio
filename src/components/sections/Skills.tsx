"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { skillFolders } from "@/data/skills";

function Folder({ name, count, open, onClick, index }: { name: string; count: number; open: boolean; onClick: () => void; index: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={open}
      aria-controls="skills-cards"
      className="group relative w-full text-left"
    >
      <span className="sr-only">{open ? "Selected: " : "Open "}</span>
      {/* back panel + tab */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 h-5 w-2/5 rounded-t-xl transition-colors ${open ? "bg-accent" : "bg-border group-hover:bg-muted/40"}`}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 top-4 rounded-2xl rounded-tl-none transition-colors ${open ? "bg-accent" : "bg-border group-hover:bg-muted/40"}`}
      />
      {/* paper peeking out */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-4 top-7 h-16 rounded-lg bg-surface shadow-sm transition-transform duration-500 ${open ? "-translate-y-4 -rotate-2" : "group-hover:-translate-y-2"}`}
      />
      {/* front panel */}
      <span
        className={`relative mt-10 flex h-28 flex-col justify-between rounded-2xl border border-border bg-surface p-4 transition-transform duration-500 [transform-origin:bottom] ${
          open ? "[transform:perspective(600px)_rotateX(-18deg)]" : "group-hover:[transform:perspective(600px)_rotateX(-8deg)]"
        }`}
      >
        <span className="font-mono text-xs text-accent-soft">{String(index + 1).padStart(2, "0")}</span>
        <span className="flex items-end justify-between gap-2">
          <span className="text-base font-semibold leading-tight text-foreground sm:text-lg">{name}</span>
          <span className="shrink-0 text-xs text-muted">{count} skills</span>
        </span>
      </span>
    </button>
  );
}

export function Skills() {
  const [active, setActive] = useState(0);
  const folder = skillFolders[active];

  return (
    <section id="skills" aria-labelledby="skills-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="skills-heading" eyebrow="Skills" title="My" accent="toolbox" />

        <Reveal className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:gap-10">
          {skillFolders.map((f, i) => (
            <Folder key={f.name} name={f.name} count={f.skills.length} index={i} open={i === active} onClick={() => setActive(i)} />
          ))}
        </Reveal>

        <div id="skills-cards" aria-live="polite" className="mt-12 min-h-[220px]">
          {/* initial={false}: the first folder is visible in the server HTML */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={folder.name}
              aria-label={`${folder.name} skills`}
              className="flex flex-wrap justify-center gap-3 md:gap-4"
              exit={{ opacity: 0, y: 10, transition: { duration: 0.15 } }}
            >
              {folder.skills.map((s, i) => {
                const mid = (folder.skills.length - 1) / 2;
                return (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, y: -70, scale: 0.6, rotate: (i - mid) * 6 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22, delay: i * 0.04 }}
                    whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-sm font-medium text-foreground shadow-sm"
                  >
                    <TechIcon name={s} className="size-5 text-accent-soft" />
                    {s}
                  </motion.li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
