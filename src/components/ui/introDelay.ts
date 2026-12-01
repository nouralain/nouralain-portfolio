/**
 * Seconds until the intro loader is out of the way. Keep in step with
 * --intro-delay in globals.css.
 */
export function introDelay(): number {
  if (typeof document === "undefined") return 0.9;
  return document.documentElement.hasAttribute("data-intro-seen") ? 0.1 : 0.9;
}
