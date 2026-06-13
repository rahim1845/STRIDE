"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const STEPS = [
  {
    eyebrow: "01 · Gait dashboard",
    title: "See what your body is doing.",
    copy: "Symmetry, stride length, assist usage — measured every step, summarised without jargon. Green means your gait is converging. You will watch it converge.",
  },
  {
    eyebrow: "02 · Mode & assist",
    title: "Control that respects you.",
    copy: "Switch modes, trim assist level, check battery — three taps, large targets, readable outdoors. Designed with users who have tremor and low vision, not just for them.",
  },
  {
    eyebrow: "03 · Physio report",
    title: "Your physiotherapist, in the loop.",
    copy: "One tap generates a clinical summary of your week — symmetry trend, assist dependence, distance. Share it with your physio, who can re-tune your assist profile remotely.",
  },
];

/* ---------- the three app screens, real DOM in a css iphone ---------- */

function ScreenDashboard() {
  return (
    <div className="flex h-full flex-col px-5 pb-5 pt-12">
      <div className="flex items-baseline justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Today · Live
        </p>
        <span className="flex items-center gap-1 font-mono text-[9px] text-accent">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Connected
        </span>
      </div>
      <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Gait symmetry
      </p>
      <div className="flex items-baseline gap-1">
        <p className="font-mono text-5xl text-bone">94</p>
        <p className="font-mono text-lg text-accent">%</p>
      </div>
      <svg viewBox="0 0 260 80" className="mt-3 w-full">
        <path
          d="M0,40 C15,12 30,12 45,40 S75,68 90,40 S120,12 135,40 S165,68 180,40 S210,12 225,40 S250,60 260,44"
          fill="none"
          stroke="#4fd8e0"
          strokeWidth="1.5"
          className="app-wave"
        />
        <path
          d="M0,44 C15,18 30,18 45,44 S75,66 90,44 S120,18 135,44 S165,66 180,44 S210,18 225,44 S250,60 260,46"
          fill="none"
          stroke="#9a978f"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
      </svg>
      <div className="mt-2 flex gap-4">
        <p className="font-mono text-[9px] text-accent">— LEFT</p>
        <p className="font-mono text-[9px] text-muted">— RIGHT</p>
      </div>
      <div className="mt-auto grid grid-cols-3 gap-2">
        {[
          ["2.4 km", "Today"],
          ["41%", "Assist used"],
          ["LOW", "Fall risk"],
        ].map(([v, k]) => (
          <div
            key={k}
            className="rounded-xl border border-bone/10 bg-surface/70 p-2.5"
          >
            <p className="font-mono text-sm text-bone">{v}</p>
            <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.15em] text-muted">
              {k}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenControl() {
  return (
    <div className="flex h-full flex-col px-5 pb-5 pt-12">
      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
        Mode
      </p>
      <div className="mt-3 flex rounded-full border border-bone/10 bg-surface/70 p-1">
        <span className="flex-1 rounded-full bg-bone py-2 text-center font-mono text-[10px] uppercase tracking-[0.15em] text-graphite">
          Walk
        </span>
        <span className="flex-1 py-2 text-center font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
          Roll
        </span>
      </div>
      <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
        Assist level
      </p>
      <div className="mt-3 flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-8 flex-1 rounded-md ${
              n <= 3 ? "bg-accent/80" : "bg-surface border border-bone/10"
            }`}
          />
        ))}
      </div>
      <p className="mt-2 text-right font-mono text-[10px] text-bone">
        3 / 5 · BALANCED
      </p>
      <div className="mt-auto flex items-center justify-between rounded-2xl border border-bone/10 bg-surface/70 p-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Battery
          </p>
          <p className="mt-1 font-mono text-2xl text-bone">76%</p>
          <p className="font-mono text-[9px] text-muted">≈ 11 km roll left</p>
        </div>
        <svg viewBox="0 0 48 48" className="h-12 w-12">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#2c3038"
            strokeWidth="4"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#4fd8e0"
            strokeWidth="4"
            strokeDasharray="125.6"
            strokeDashoffset="30"
            strokeLinecap="round"
            transform="rotate(-90 24 24)"
          />
        </svg>
      </div>
    </div>
  );
}

function ScreenReport() {
  return (
    <div className="flex h-full flex-col px-5 pb-5 pt-12">
      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
        Weekly report · 7–13 Jun
      </p>
      <div className="mt-4 flex items-end gap-1.5" aria-hidden="true">
        {[42, 55, 48, 66, 71, 78, 84].map((h, i) => (
          <div key={i} className="flex-1">
            <div
              className={`rounded-sm ${i === 6 ? "bg-accent" : "bg-bone/25"}`}
              style={{ height: `${h * 0.8}px` }}
            />
          </div>
        ))}
      </div>
      <p className="mt-2 font-mono text-[9px] text-muted">
        SYMMETRY TREND · +9% THIS WEEK
      </p>
      <div className="mt-5 space-y-2">
        {[
          ["Distance", "16.8 km"],
          ["Assist dependence", "↓ 41% → 34%"],
          ["Wheel-lock events", "2, both stumble-saves"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="flex items-baseline justify-between border-b border-bone/10 pb-2"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
              {k}
            </p>
            <p className="font-mono text-[11px] text-bone">{v}</p>
          </div>
        ))}
      </div>
      <button
        type="button"
        tabIndex={-1}
        className="mt-auto rounded-full bg-accent py-3 text-center font-mono text-[10px] uppercase tracking-[0.15em] text-graphite"
      >
        Share with physiotherapist
      </button>
    </div>
  );
}

const SCREENS = [ScreenDashboard, ScreenControl, ScreenReport];

export default function AppShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const screenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);
    if (r) {
      // show first screen and all copy, no choreography
      screenRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = i === 0 ? "1" : "0";
      });
      copyRefs.current.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      return;
    }

    let active = 0;
    const isMobile = () => window.matchMedia("(max-width: 1023px)").matches;
    const show = (idx: number) => {
      if (idx === active) return;
      const prev = active;
      active = idx;
      const dir = idx > prev ? 1 : -1;
      const dimAlpha = isMobile() ? 0 : 0.18;
      const prevScreen = screenRefs.current[prev];
      const nextScreen = screenRefs.current[idx];
      if (prevScreen && nextScreen) {
        gsap.to(prevScreen, {
          yPercent: -8 * dir,
          autoAlpha: 0,
          duration: 0.4,
          ease: "power2.in",
        });
        gsap.fromTo(
          nextScreen,
          { yPercent: 10 * dir, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" }
        );
      }
      copyRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          autoAlpha: i === idx ? 1 : dimAlpha,
          y: i === idx ? 0 : 8,
          duration: 0.45,
          ease: "power2.out",
        });
      });
    };

    // initial state
    screenRefs.current.forEach((el, i) => {
      if (el) gsap.set(el, { autoAlpha: i === 0 ? 1 : 0 });
    });
    copyRefs.current.forEach((el, i) => {
      if (el)
        gsap.set(el, {
          autoAlpha: i === 0 ? 1 : isMobile() ? 0 : 0.18,
          y: i === 0 ? 0 : 8,
        });
    });

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        const idx = Math.min(2, Math.floor(s.progress * 3));
        show(idx);
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="App walkthrough"
      className={reduced ? "" : "h-[300vh]"}
    >
      <div
        className={`${
          reduced ? "" : "sticky top-0 h-screen"
        } flex items-center`}
      >
        <div className="container-site grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-2">
          {/* device frame */}
          <div className="mx-auto">
            <div className="relative h-[440px] w-[214px] rounded-[2.4rem] border border-bone/15 bg-surface/40 p-2 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] lg:h-[560px] lg:w-[272px] lg:rounded-[2.8rem]">
              <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] border border-bone/10 bg-graphite">
                {/* dynamic island */}
                <div className="absolute left-1/2 top-3 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
                {SCREENS.map((Screen, i) => (
                  <div
                    key={i}
                    ref={(el) => {
                      screenRefs.current[i] = el;
                    }}
                    className="absolute inset-0"
                    aria-hidden={i !== 0}
                  >
                    <Screen />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* stepped copy — overlapped on mobile, stacked on desktop */}
          <div className="relative min-h-[230px] lg:flex lg:min-h-0 lg:flex-col lg:gap-14">
            {STEPS.map((s, i) => (
              <div
                key={s.eyebrow}
                ref={(el) => {
                  copyRefs.current[i] = el;
                }}
                className="absolute inset-x-0 top-0 lg:static"
              >
                <p className="text-data mb-3 text-accent">{s.eyebrow}</p>
                <h2 className="text-display-sm">{s.title}</h2>
                <p className="mt-4 max-w-md text-muted">{s.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
