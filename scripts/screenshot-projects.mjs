// Takes fresh 16:10 screenshots of every project's live demo and saves them
// as public/projects/<slug>.webp.
//
// Usage:  node scripts/screenshot-projects.mjs [slug ...]
//   (no slugs = all projects)
//
// Headless Chrome runs with a virtual-time budget, so intro / fade-in
// animations finish before the screenshot is taken (otherwise sites with
// entrance animations come out empty).

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const WIDTH = 1440;
const HEIGHT = 900; // 16:10
const WAIT_MS = Number(process.env.WAIT_MS ?? 15000); // virtual time given to the page before capturing
const OUT_WIDTH = 1280;

const CHROME_PATHS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const chrome = CHROME_PATHS.find(existsSync);
if (!chrome) throw new Error("Chrome not found");

// Read slugs + demo URLs from the data file without compiling TypeScript.
const source = readFileSync(new URL("../src/data/projects.ts", import.meta.url), "utf8");
const projects = [...source.matchAll(/slug:\s*"([^"]+)"[\s\S]*?demo:\s*"([^"]+)"/g)].map(
  ([, slug, demo]) => ({ slug, demo }),
);

const only = process.argv.slice(2);
const targets = only.length ? projects.filter((p) => only.includes(p.slug)) : projects;

const tmp = mkdtempSync(join(tmpdir(), "shots-"));
try {
  for (const { slug, demo } of targets) {
    const png = join(tmp, `${slug}.png`);
    console.log(`→ ${slug}  ${demo}`);
    execFileSync(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--user-data-dir=${join(tmp, "profile")}`,
      `--window-size=${WIDTH},${HEIGHT}`,
      `--virtual-time-budget=${WAIT_MS}`,
      `--screenshot=${png}`,
      demo,
    ], { stdio: "ignore", timeout: 90_000 });

    await sharp(png)
      .extract({ left: 0, top: 0, width: WIDTH, height: HEIGHT })
      .resize(OUT_WIDTH)
      .webp({ quality: 82 })
      .toFile(`public/projects/${slug}.webp`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
console.log("Done.");
