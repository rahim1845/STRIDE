"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { HomeStage } from "@/lib/three/homeStage";
import { ButtonLink } from "@/components/ui/Button";
import GlassPanel from "@/components/ui/GlassPanel";

const scrim: React.CSSProperties = {
  background:
    "radial-gradient(closest-side, rgba(22,24,29,0.88) 30%, rgba(22,24,29,0.55) 65%, transparent 100%)",
};

const PROBLEM_LABELS = [
  {
    anchor: "ankle",
    stat: "1 in 5",
    text: "stroke survivors live with foot drop",
  },
  {
    anchor: "sole",
    stat: "2–3×",
    text: "the metabolic cost of every step",
  },
  {
    anchor: "toe",
    stat: "62%",
    text: "cut daily trips before muscles fail — confidence does",
  },
];

export default function HomeExperience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const labelLayerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dispMapRef = useRef<SVGFEDisplacementMapElement>(null);
  const telemetryPathRef = useRef<SVGPathElement>(null);
  const telemetryDotRef = useRef<SVGCircleElement>(null);
  const torqueRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const speedRef = useRef<HTMLSpanElement>(null);
  const symmetryRef = useRef<HTMLSpanElement>(null);
  const fallRiskRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HomeStage | null>(null);

  const [mode, setMode] = useState<"walk" | "roll">("walk");
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let stage: HomeStage | null = null;
    let killed = false;
    const triggers: ScrollTrigger[] = [];
    let labelsActive = false;

    (async () => {
      const { HomeStage } = await import("@/lib/three/homeStage");
      if (killed || !canvasRef.current) return;

      // thin cyan loading line — the model is procedural so this is fast
      const loadProxy = { v: 0 };
      gsap.to(loadProxy, {
        v: 100,
        duration: 0.7,
        ease: "power2.out",
        onUpdate: () => setProgress(Math.round(loadProxy.v)),
        onComplete: () => setLoaded(true),
      });

      stage = new HomeStage(canvasRef.current, reduced);
      stageRef.current = stage;
      stage.onModeChange = (roll) => setMode(roll ? "roll" : "walk");

      const onResize = () => stage?.resize();
      onResize();
      window.addEventListener("resize", onResize);
      (stage as unknown as { _onResize?: () => void })._onResize = onResize;

      // project problem-section stat labels onto the model each frame
      stage.onFrame = (s) => {
        if (!labelsActive) return;
        PROBLEM_LABELS.forEach((l, i) => {
          const el = labelRefs.current[i];
          if (!el) return;
          const p = s.projectAnchor(l.anchor);
          if (!p) {
            el.style.opacity = "0";
            return;
          }
          el.style.opacity = "1";
          el.style.transform = `translate(${p.x}px, ${p.y}px)`;
        });
      };

      if (reduced) {
        // static experience: final values, no scrubbing
        if (torqueRef.current) torqueRef.current.textContent = "12.0";
        if (phaseRef.current) phaseRef.current.textContent = "SWING";
        if (speedRef.current) speedRef.current.textContent = "10.0";
        if (symmetryRef.current) symmetryRef.current.textContent = "94";
        if (fallRiskRef.current) fallRiskRef.current.textContent = "0.07";
        return;
      }

      const secs = gsap.utils.toArray<HTMLElement>("[data-home-sec]");

      // camera transitions between section poses
      secs.forEach((el, i) => {
        if (i === 0) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: "top bottom",
            end: "top top",
            onUpdate: (st) => stage?.setBlend(i - 1, st.progress),
          })
        );
      });

      // problem: anchored stat labels
      triggers.push(
        ScrollTrigger.create({
          trigger: secs[1],
          start: "top 35%",
          end: "bottom 70%",
          onToggle: (st) => {
            labelsActive = st.isActive;
            if (labelLayerRef.current)
              gsap.to(labelLayerRef.current, {
                autoAlpha: st.isActive ? 1 : 0,
                duration: 0.5,
              });
          },
        })
      );

      // walk: gait scrub + telemetry line draw
      const tPath = telemetryPathRef.current;
      const tLen = tPath ? tPath.getTotalLength() : 0;
      if (tPath) {
        tPath.style.strokeDasharray = `${tLen}`;
        tPath.style.strokeDashoffset = `${tLen}`;
      }
      triggers.push(
        ScrollTrigger.create({
          trigger: secs[2],
          start: "top top",
          end: "bottom bottom",
          onEnter: () => stage?.clearOverride(),
          onEnterBack: () => stage?.clearOverride(),
          onUpdate: (st) => {
            const p = st.progress;
            stage?.setGait(p * 2);
            if (tPath) tPath.style.strokeDashoffset = `${tLen * (1 - p)}`;
            if (tPath && telemetryDotRef.current && tLen > 0) {
              const pt = tPath.getPointAtLength(tLen * p);
              telemetryDotRef.current.setAttribute("cx", `${pt.x}`);
              telemetryDotRef.current.setAttribute("cy", `${pt.y}`);
            }
            const phase = p * 2 * Math.PI * 2;
            if (torqueRef.current)
              torqueRef.current.textContent = (
                Math.abs(Math.sin(phase)) * 12
              ).toFixed(1);
            if (phaseRef.current)
              phaseRef.current.textContent =
                Math.sin(phase) > 0 ? "SWING" : "STANCE";
          },
        })
      );

      // roll: deploy scrub, speed readout, ground streak
      triggers.push(
        ScrollTrigger.create({
          trigger: secs[3],
          start: "top top",
          end: "bottom bottom",
          onEnter: () => stage?.clearOverride(),
          onEnterBack: () => stage?.clearOverride(),
          onUpdate: (st) => {
            const p = st.progress;
            stage?.setScrollDeploy(Math.min(1, p / 0.45));
            const sp = Math.max(0, (p - 0.45) / 0.55);
            stage?.setStreak(sp);
            if (speedRef.current)
              speedRef.current.textContent = (sp * 10).toFixed(1);
          },
        })
      );

      // ai: top-down orbit + scrub-driven counters
      triggers.push(
        ScrollTrigger.create({
          trigger: secs[4],
          start: "top top",
          end: "bottom bottom",
          onUpdate: (st) => {
            const p = st.progress;
            stage?.setOrbit(p);
            stage?.setStreak(0.12);
            if (symmetryRef.current)
              symmetryRef.current.textContent = `${Math.round(
                Math.min(1, p * 2.5) * 94
              )}`;
            if (fallRiskRef.current)
              fallRiskRef.current.textContent = (
                Math.min(1, p * 2.5) * 0.07
              ).toFixed(2);
          },
        })
      );

      // handoff: settle in roll mode, faint streak
      triggers.push(
        ScrollTrigger.create({
          trigger: secs[5],
          start: "top 80%",
          onEnter: () => stage?.setStreak(0.18),
        })
      );

      ScrollTrigger.refresh();
    })();

    // hero h1 liquid displacement — mouse velocity drives the filter
    let dispTarget = 0;
    let dispCurrent = 0;
    let rafId = 0;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const v = Math.min(Math.hypot(e.movementX, e.movementY), 50);
      dispTarget = Math.max(dispTarget, v * 0.3);
    };
    const dispTick = () => {
      dispTarget *= 0.94;
      dispCurrent += (dispTarget - dispCurrent) * 0.12;
      dispMapRef.current?.setAttribute(
        "scale",
        `${(2 + dispCurrent).toFixed(2)}`
      );
      rafId = requestAnimationFrame(dispTick);
    };
    if (!reduced && fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      rafId = requestAnimationFrame(dispTick);
    }

    return () => {
      killed = true;
      triggers.forEach((t) => t.kill());
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
      if (stage) {
        const r = (stage as unknown as { _onResize?: () => void })._onResize;
        if (r) window.removeEventListener("resize", r);
        stage.dispose();
      }
      stageRef.current = null;
    };
  }, []);

  const setUserMode = (m: "walk" | "roll") => {
    setMode(m);
    stageRef.current?.setOverrideDeploy(m === "roll" ? 1 : 0);
    if (m === "roll") stageRef.current?.setStreak(0.3);
  };

  return (
    <div ref={rootRef} className="relative bg-graphite">
      {/* svg filter for the hero h1 liquid displacement */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id="hero-liquid">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.05"
            numOctaves="2"
            seed="3"
            result="noise"
          />
          <feDisplacementMap
            ref={dispMapRef}
            in="SourceGraphic"
            in2="noise"
            scale="2"
          />
        </filter>
      </svg>

      {/* fixed 3d stage */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`3D model of STRIDE robotic shoe, currently in ${mode} mode`}
        className={`fixed inset-0 z-0 h-full w-full transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ pointerEvents: "none" }}
      />

      {/* loading line */}
      {!loaded && (
        <div className="fixed inset-x-0 top-0 z-30">
          <div
            className="h-px bg-accent transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
          <p className="text-data mt-3 pl-6 text-accent/80">{progress}%</p>
        </div>
      )}

      {/* anchored stat labels (problem section) */}
      <div
        ref={labelLayerRef}
        className="pointer-events-none fixed inset-0 z-20 opacity-0"
        aria-hidden="true"
      >
        {PROBLEM_LABELS.map((l, i) => (
          <div
            key={l.anchor}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className="absolute left-0 top-0 will-change-transform"
          >
            <div className="flex items-start gap-3 pl-3">
              <span className="mt-1.5 block h-px w-10 bg-accent/70" />
              <div>
                <p className="font-mono text-xl text-bone">{l.stat}</p>
                <p className="text-data mt-1 max-w-[180px] text-muted">
                  {l.text}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* WALK / ROLL toggle */}
      <div
        className="fixed right-4 top-20 z-40 md:right-8 md:top-24"
        role="group"
        aria-label="Shoe mode — switches the 3D model between walk and roll"
      >
        <GlassPanel className="flex overflow-hidden rounded-full p-1">
          {(["walk", "roll"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setUserMode(m)}
              aria-pressed={mode === m}
              className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                mode === m
                  ? m === "roll"
                    ? "bg-accent text-graphite"
                    : "bg-bone text-graphite"
                  : "text-muted hover:text-bone"
              }`}
            >
              {m}
            </button>
          ))}
        </GlassPanel>
      </div>

      {/* 1 — hero */}
      <section
        data-home-sec
        className="relative z-10 flex min-h-screen items-end"
      >
        <div className="container-site pb-24 pt-40">
          <div className="max-w-3xl rounded-3xl p-6 sm:p-10" style={scrim}>
            <p className="text-data anim-rise mb-6 text-accent">
              Robotic assistive footwear
            </p>
            <h1
              className="text-display anim-rise anim-d1"
              style={{ filter: "url(#hero-liquid)" }}
            >
              Walk again.
              <br />
              Then keep going.
            </h1>
            <p className="anim-rise anim-d2 mt-7 max-w-md text-lg leading-relaxed text-muted">
              Robotic footwear for the 40 million people the mobility industry
              forgot.
            </p>
          </div>
          <div className="anim-rise anim-d3 mt-14 flex items-center gap-4 pl-6 sm:pl-10">
            <span
              className="block h-10 w-px origin-top bg-bone/40"
              style={{ animation: "scroll-pulse 2.2s ease-in-out infinite" }}
            />
            <p className="text-data text-muted">Scroll</p>
          </div>
        </div>
      </section>

      {/* 2 — problem */}
      <section data-home-sec className="relative z-10 h-[170vh]">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container-site">
            <div className="max-w-md rounded-3xl p-6 sm:p-8" style={scrim}>
              <p className="text-data mb-5 text-muted">The problem</p>
              <h2 className="text-display-sm">
                Every step costs more than it should.
              </h2>
              <p className="mt-6 text-muted">
                Foot drop. Post-stroke weakness. The fatigue that makes a
                500-metre walk feel like five kilometres. Canes steady you and
                wheelchairs carry you — nothing in between gives a step back
                its power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — walk mode */}
      <section data-home-sec className="relative z-10 h-[240vh]">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container-site grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="max-w-md rounded-3xl p-6 sm:p-8" style={scrim}>
              <p className="text-data mb-5 text-accent">Walk mode</p>
              <h2 className="text-display-sm">Your ankle, augmented.</h2>
              <p className="mt-6 text-muted">
                The exoskeleton reads your intent in 40 milliseconds, lifts the
                toe through swing, and returns up to 12 newton-metres at
                push-off. Wheels stay locked flush in the sole. It feels less
                like a machine and more like a stronger you.
              </p>
            </div>
            <div className="justify-self-end">
              <GlassPanel className="w-full max-w-sm p-6">
                <div className="flex items-baseline justify-between">
                  <p className="text-data text-muted">Live gait telemetry</p>
                  <p className="font-mono text-xs text-accent">
                    <span ref={phaseRef}>STANCE</span>
                  </p>
                </div>
                <svg
                  viewBox="0 0 360 140"
                  className="mt-4 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="70"
                    x2="360"
                    y2="70"
                    stroke="#9a978f"
                    strokeOpacity="0.25"
                    strokeDasharray="3 5"
                  />
                  <path
                    ref={telemetryPathRef}
                    d="M0,70 C25,18 55,18 80,70 S125,122 160,70 S210,18 240,70 S290,122 320,70 S350,40 360,52"
                    fill="none"
                    stroke="#4fd8e0"
                    strokeWidth="2"
                  />
                  <circle
                    ref={telemetryDotRef}
                    r="4"
                    cx="0"
                    cy="70"
                    fill="#4fd8e0"
                  />
                </svg>
                <div className="mt-4 flex items-baseline justify-between border-t border-bone/10 pt-4">
                  <p className="text-data text-muted">Assist torque</p>
                  <p className="font-mono text-lg text-bone">
                    <span ref={torqueRef}>0.0</span>{" "}
                    <span className="text-xs text-muted">NM</span>
                  </p>
                </div>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>

      {/* 4 — roll mode */}
      <section data-home-sec className="relative z-10 h-[260vh]">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container-site flex justify-end">
            <div
              className="mt-24 max-w-md rounded-3xl p-6 text-right sm:p-8 lg:mt-0"
              style={scrim}
            >
              <p className="text-data mb-5 text-accent">Roll mode</p>
              <h2 className="text-display-sm">
                When walking is the obstacle, glide.
              </h2>
              <p className="mt-6 text-muted">
                Four inline wheels rotate out and lock. AI keeps you balanced
                and capped at a safe 10 km/h — your legs rest while you keep
                moving.
              </p>
              <div className="mt-8 inline-flex items-baseline gap-2 border-t border-bone/10 pt-6">
                <p className="font-mono text-5xl text-accent">
                  <span ref={speedRef}>0.0</span>
                </p>
                <p className="text-data text-muted">km/h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — ai strip */}
      <section data-home-sec className="relative z-10 h-[220vh]">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container-site grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-md rounded-3xl p-6 sm:p-8" style={scrim}>
              <p className="text-data mb-5 text-accent">The gait engine</p>
              <h2 className="text-display-sm">It knows the ground. It knows you.</h2>
              <p className="mt-6 text-muted">
                STRIDE learns your gait in 11 steps, adjusts torque 200 times a
                second, and locks the wheels the instant your balance dips.
              </p>
            </div>
            <GlassPanel className="w-full max-w-sm p-6 lg:justify-self-end">
              <p className="text-data text-muted">Live session</p>
              <div className="mt-5 space-y-5">
                <div className="flex items-baseline justify-between">
                  <p className="text-data text-muted">Gait symmetry</p>
                  <p className="font-mono text-2xl text-accent">
                    <span ref={symmetryRef}>0</span>
                    <span className="text-sm">%</span>
                  </p>
                </div>
                <div className="flex items-baseline justify-between border-t border-bone/10 pt-5">
                  <p className="text-data text-muted">Fall-risk score</p>
                  <p className="font-mono text-2xl text-bone">
                    <span ref={fallRiskRef}>0.00</span>{" "}
                    <span className="text-xs text-accent">LOW</span>
                  </p>
                </div>
                <div className="flex items-baseline justify-between border-t border-bone/10 pt-5">
                  <p className="text-data text-muted">Terrain read</p>
                  <p className="font-mono text-sm text-bone">
                    TARMAC · DRY · GRIP 0.82
                  </p>
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </section>

      {/* 6 — handoff */}
      <section
        data-home-sec
        className="relative z-10 flex min-h-screen items-center"
      >
        <div className="container-site flex flex-col items-center text-center">
          <div className="rounded-3xl p-8 sm:p-12" style={scrim}>
            <h2 className="text-display max-w-3xl">
              Mobility is a right, not a feature.
            </h2>
            <p className="mx-auto mt-7 max-w-md text-muted">
              The first thousand pairs are being fitted now. One of them could
              be yours.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink href="/product">Explore the product</ButtonLink>
              <ButtonLink href="/app" variant="ghost">
                Get the app
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
