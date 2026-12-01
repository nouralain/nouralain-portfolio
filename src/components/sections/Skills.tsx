"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FiMonitor, FiPlus, FiServer, FiTool, FiX } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { skillFolders, type SkillFolder } from "@/data/skills";

const folderIcons: Record<SkillFolder["id"], IconType> = {
  frontend: FiMonitor,
  backend: FiServer,
  tools: FiTool,
};

/* Where the icon tiles sit while tucked inside a closed folder: an arc, left to right. */
const peekSlots = [
  { left: "8%", top: -22, rotate: -12 },
  { left: "22%", top: -34, rotate: -7 },
  { left: "36%", top: -40, rotate: -2 },
  { left: "50%", top: -36, rotate: 4 },
  { left: "65%", top: 4, rotate: 9 },
  { left: "79%", top: 28, rotate: 14 },
];

/* Folder front, drawn on a 432x232 grid: raised tab, S-curve, lower shoulder. */
const FRONT_PATH =
  "M0 24Q0 0 24 0H222C278 0 276 72 336 72H408Q432 72 432 96V208Q432 232 408 232H24Q0 232 0 208Z";

/* Gap above the folder (mt-12) plus enough to clear the lower shoulder of its front. */
const PILL_START_DEPTH = 48 + 80;

type FolderProps = {
  folder: SkillFolder;
  index: number;
  open: boolean;
  onToggle: () => void;
};

function Folder({ folder, index, open, onToggle }: FolderProps) {
  const Icon = folderIcons[folder.id];
  const titleId = `skills-${folder.id}-title`;
  const descriptionId = `skills-${folder.id}-description`;
  const listId = `skills-${folder.id}-list`;
  const listRef = useRef<HTMLUListElement>(null);

  // How far each pill travels: from its place above the folder down to behind the folder front.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      for (const pill of list.querySelectorAll("li")) {
        pill.style.setProperty("--slide", `${list.clientHeight - pill.offsetTop + PILL_START_DEPTH}px`);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [open]);

  return (
    // Reversed column: the button comes first for screen readers, the skills show above it.
    <div className="mx-auto flex w-full max-w-md flex-col-reverse lg:max-w-none">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        // Above the list, so pills slide out from behind the folder front.
        className="group relative z-10 mt-12 block h-56 w-full text-left"
      >
        {/* icons inside the folder: they leave it when it opens */}
        <span aria-hidden="true">
          {folder.skills.slice(0, peekSlots.length).map((skill, i) => {
            const slot = peekSlots[i];
            return (
              <span
                key={skill}
                style={{ left: slot.left, top: slot.top, rotate: `${slot.rotate}deg` }}
                className={`absolute flex size-14 justify-center rounded-xl border border-border bg-surface pt-2 shadow-sm transition duration-500 ${
                  open ? "-translate-y-16 opacity-0" : "group-hover:-translate-y-2"
                }`}
              >
                <TechIcon name={skill} className="size-6 text-foreground" />
              </span>
            );
          })}
        </span>

        <svg
          aria-hidden="true"
          viewBox="0 0 432 232"
          preserveAspectRatio="none"
          className={`absolute inset-0 size-full overflow-visible transition-[filter] duration-500 ${
            open ? "drop-shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_35%,transparent)]" : "drop-shadow-lg"
          }`}
        >
          <path
            d={FRONT_PATH}
            vectorEffect="non-scaling-stroke"
            className={`transition-colors duration-300 ${
              open
                ? "fill-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] stroke-accent-soft"
                : "fill-surface stroke-border group-hover:stroke-muted"
            }`}
          />
        </svg>

        <span className="relative flex h-full flex-col p-5">
          <span className="flex max-w-[66%] items-center gap-3">
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                open ? "bg-accent text-on-accent" : "bg-border text-foreground"
              }`}
            >
              <Icon className="size-5" />
            </span>
            <span id={titleId} className="text-base font-semibold leading-tight text-foreground sm:text-lg">
              {folder.name}
            </span>
          </span>

          <span id={descriptionId} className="mt-8 text-sm leading-relaxed text-muted">
            {folder.description}
          </span>

          <span className="mt-auto flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-muted">
              {String(index + 1).padStart(2, "0")} · {folder.skills.length} items
            </span>
            <span
              aria-hidden="true"
              className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${
                open ? "border-accent-soft text-accent-soft" : "border-border text-foreground"
              }`}
            >
              {open ? "Close" : "Open"}
              {open ? <FiX className="size-4" /> : <FiPlus className="size-4" />}
            </span>
          </span>
        </span>
      </button>

      {/* On wide screens a closed list keeps its space, so nothing jumps when folders switch. */}
      <ul
        ref={listRef}
        id={listId}
        aria-labelledby={titleId}
        // Closing stays visible until the pills are back inside (wide screens).
        className={`relative flex flex-wrap content-end justify-center gap-2 ${
          open ? "" : "hidden lg:invisible lg:flex lg:transition-[visibility] lg:duration-500"
        }`}
      >
        {folder.skills.map((skill, i) => (
          <li
            key={skill}
            style={{ "--i": i, rotate: `${((i % 3) - 1) * 2}deg` } as CSSProperties}
            className={`flex items-center gap-2 rounded-full border border-accent-soft/50 bg-surface px-3.5 py-2 text-sm font-medium text-foreground shadow-sm ${
              open ? "skill-pill-out" : "skill-pill-in"
            }`}
          >
            <TechIcon name={skill} className="size-4 text-accent-soft" />
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  // The first folder starts open, so skills show without a click (and without JavaScript).
  const [openId, setOpenId] = useState<SkillFolder["id"] | null>(skillFolders[0].id);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="skills-heading" eyebrow="Skills" title="My" accent="toolbox" />

        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {skillFolders.map((folder, i) => (
            <Folder
              key={folder.id}
              folder={folder}
              index={i}
              open={folder.id === openId}
              onToggle={() => setOpenId((current) => (current === folder.id ? null : folder.id))}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
