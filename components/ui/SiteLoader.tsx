"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full-screen branded entry loader. Lives in the root layout, so it shows on
 * first load / hard refresh only (it stays mounted across client-side route
 * changes). Counts to 100 tied to font readiness + a minimum brand beat, then
 * lifts like a curtain. Reduced motion collapses the slide via the global
 * transition-duration override.
 */
export default function SiteLoader() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"load" | "reveal" | "gone">("load");
  const lockedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const MIN = reduced ? 350 : 1100;
    // hard ceiling: always complete by here, even if fonts.ready never settles
    const MAXWAIT = MIN + 1400;
    const start = performance.now();

    let fontsReady = false;
    const fr = (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
    if (fr) fr.then(() => (fontsReady = true)).catch(() => (fontsReady = true));
    else fontsReady = true;

    // lock scroll behind the curtain
    document.documentElement.style.overflow = "hidden";
    lockedRef.current = true;

    let cur = 0;
    let raf = 0;
    const loop = (now: number) => {
      const elapsed = now - start;
      // creep to 92% on a time curve; complete once fonts are in (or we hit the ceiling)
      let target = Math.min(92, (elapsed / MIN) * 100);
      if ((fontsReady && elapsed >= MIN) || elapsed >= MAXWAIT) target = 100;
      cur += (target - cur) * 0.12;
      if (target === 100 && cur > 99.3) cur = 100;
      setPct(cur);

      if (cur >= 100) {
        document.documentElement.style.overflow = "";
        lockedRef.current = false;
        setPhase("reveal");
        window.setTimeout(() => setPhase("gone"), reduced ? 200 : 850);
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      if (lockedRef.current) document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-graphite transition-transform duration-[850ms] ease-out-expo ${
        phase === "reveal" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <p className="text-data mb-7 text-accent">Robotic assistive footwear</p>
      <p className="font-display text-6xl font-bold tracking-tight text-bone md:text-7xl">
        STRIDE<span className="text-accent">.</span>
      </p>
      <div className="mt-9 flex w-56 items-center gap-4">
        <div className="h-px flex-1 overflow-hidden bg-bone/15">
          <div
            className="h-full origin-left bg-accent"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
        <span className="w-9 text-right font-mono text-xs tabular-nums text-muted">
          {Math.round(pct).toString().padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
