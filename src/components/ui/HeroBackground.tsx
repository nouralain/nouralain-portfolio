/**
 * Decorative hero backdrop: slowly drifting burgundy glows + a fine grain overlay.
 * Pure CSS (see `.hero-glow` / `.hero-grain` in globals.css); motion stops under
 * prefers-reduced-motion via the global rule.
 */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Main glow, sits behind the code window on desktop */}
      <div className="hero-glow hero-glow-a absolute right-[-10%] top-[10%] size-[34rem] sm:size-[40rem] lg:right-[2%] lg:top-[14%]" />
      {/* Secondary, softer glow under the headline */}
      <div className="hero-glow hero-glow-b absolute left-[-20%] top-[45%] size-[26rem] sm:size-[32rem] lg:left-[-8%]" />
      <div className="hero-grain absolute inset-0" />
    </div>
  );
}
