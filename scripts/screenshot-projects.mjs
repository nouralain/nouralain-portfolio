// Takes fresh 16:10 screenshots of every project's live demo and saves them
// as public/projects/<slug>.webp.
//
// Usage:  node scripts/screenshot-projects.mjs [slug ...]
//   (no slugs = all projects)
//   WAIT_MS=12000 node scripts/screenshot-projects.mjs afaq   (wait longer)
//
// Drives headless Chrome over the DevTools protocol and waits in real time:
// page load → all images, videos and fonts ready → WAIT_MS extra for
// entrance animations. Otherwise sites with fade-ins come out empty.

import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const WIDTH = 1440;
const HEIGHT = 900; // 16:10
const WAIT_MS = Number(process.env.WAIT_MS ?? 6000); // extra real time after everything has loaded
const LOAD_TIMEOUT_MS = 45000;
const OUT_WIDTH = 1280;
const PORT = 9334;

const CHROME_PATHS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const chromePath = CHROME_PATHS.find(existsSync);
if (!chromePath) throw new Error("Chrome not found");

// Read slugs + demo URLs from the data file without compiling TypeScript.
const source = readFileSync(new URL("../src/data/projects.ts", import.meta.url), "utf8");
const projects = [...source.matchAll(/slug:\s*"([^"]+)"[\s\S]*?demo:\s*"([^"]+)"/g)].map(
  ([, slug, demo]) => ({ slug, demo }),
);
const only = process.argv.slice(2);
const targets = only.length ? projects.filter((p) => only.includes(p.slug)) : projects;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Resolves once every image, video and web font on the page is ready.
const ASSETS_READY = `(async () => {
  await document.fonts.ready;
  const until = (ok) => new Promise((r) => { const t = setInterval(() => ok() && (clearInterval(t), r()), 200); });
  await until(() => document.readyState === "complete");
  await until(() => [...document.images].every((i) => i.complete));
  await until(() => [...document.querySelectorAll("video")].every((v) => v.readyState >= 3 || v.error));
  return true;
})()`;

const tmp = mkdtempSync(join(tmpdir(), "shots-"));
const chrome = spawn(chromePath, [
  "--headless=new",
  "--hide-scrollbars",
  "--autoplay-policy=no-user-gesture-required",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${join(tmp, "profile")}`,
  `--window-size=${WIDTH},${HEIGHT}`,
  "about:blank",
], { stdio: "ignore" });

try {
  // Connect to the page over the DevTools protocol.
  let tabs;
  for (let i = 0; i < 50 && !tabs; i++) {
    try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch { await sleep(200); }
  }
  const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    pending.get(msg.id)?.(msg.result);
    pending.delete(msg.id);
  };
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const id = ++nextId;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });

  for (const { slug, demo } of targets) {
    console.log(`→ ${slug}  ${demo}`);
    await send("Page.navigate", { url: demo });
    await sleep(1000);
    await Promise.race([
      send("Runtime.evaluate", { expression: ASSETS_READY, awaitPromise: true }),
      sleep(LOAD_TIMEOUT_MS).then(() => console.warn("  (load timeout, capturing anyway)")),
    ]);
    await sleep(WAIT_MS);

    const { data } = await send("Page.captureScreenshot", { format: "png" });
    await sharp(Buffer.from(data, "base64"))
      .resize(OUT_WIDTH)
      .webp({ quality: 82 })
      .toFile(`public/projects/${slug}.webp`);
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(500);
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
console.log("Done.");
