"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { ProductStage, ProductPart } from "@/lib/three/productStage";

type Block = {
  part: ProductPart;
  eyebrow: string;
  title: string;
  copy: string;
  data: [string, string][];
};

const BLOCKS: Block[] = [
  {
    part: "sole",
    eyebrow: "01 · Sole chassis",
    title: "A chassis, not a sole.",
    copy: "The deck is a torsion-controlled composite structure — stiff where your foot needs support, compliant where it needs to flex. The wheel channel, drive electronics and sensor array are machined into it, not bolted on.",
    data: [
      ["Structure", "Carbon-composite monocoque"],
      ["Weight", "1.4 kg per shoe"],
    ],
  },
  {
    part: "wheels",
    eyebrow: "02 · Wheel module",
    title: "Four wheels. Flush until needed.",
    copy: "Inline wheels sit recessed in the chassis, locked flat while you walk. Switch to roll and they rotate out, drop, and lock in 300 milliseconds. The same actuators brake them the instant the gait engine reads a balance dip.",
    data: [
      ["Deploy time", "0.3 s"],
      ["Top speed", "10 km/h, governed"],
    ],
  },
  {
    part: "exo",
    eyebrow: "03 · Ankle drive",
    title: "Twelve newton-metres of quiet help.",
    copy: "A brushless actuator on each side of the ankle reads your intent in 40 milliseconds and lifts the toe through swing, then returns energy at push-off. It assists your pattern — it never overrides it.",
    data: [
      ["Assist torque", "12 Nm peak"],
      ["Control rate", "200 Hz"],
    ],
  },
  {
    part: "battery",
    eyebrow: "04 · Battery",
    title: "Power for a full day out.",
    copy: "A slim swappable cell sits under the arch, balanced so you never feel it. Fourteen kilometres of roll, nine hours of walk assist, and a fast charger that gets you to 80% during a long lunch.",
    data: [
      ["Range", "14 km roll · 9 hr assist"],
      ["Fast charge", "80% in 50 min"],
    ],
  },
];

export default function ProductGallery() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<ProductStage | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let stage: ProductStage | null = null;
    let killed = false;
    const triggers: ScrollTrigger[] = [];
    let ro: ResizeObserver | null = null;

    (async () => {
      const { ProductStage } = await import("@/lib/three/productStage");
      if (killed || !canvasRef.current) return;
      stage = new ProductStage(canvasRef.current, reduced);
      stageRef.current = stage;

      ro = new ResizeObserver(() => stage?.resize());
      ro.observe(canvasRef.current);
      stage.resize();

      if (reduced) return;

      // camera sweeps across the four angles as the feature column scrolls
      triggers.push(
        ScrollTrigger.create({
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (st) => stage?.setBlend(st.progress * 3),
        })
      );

      blockRefs.current.forEach((el, i) => {
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 40%",
            onToggle: (st) => {
              if (!st.isActive) return;
              stage?.setGlow(BLOCKS[i].part);
              stage?.setDeploy(BLOCKS[i].part === "wheels" ? 1 : 0);
            },
          })
        );
        gsap.fromTo(
          el,
          { opacity: 0.25, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 75%" },
          }
        );
      });

      ScrollTrigger.refresh();
    })();

    return () => {
      killed = true;
      triggers.forEach((t) => t.kill());
      ro?.disconnect();
      stage?.dispose();
      stageRef.current = null;
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      aria-label="Product feature gallery"
      className="bg-bone text-graphite"
    >
      <h2 className="sr-only">Component gallery</h2>
      <div className="container-site lg:grid lg:grid-cols-2 lg:gap-10">
        {/* viewport — pinned beside the feature column on desktop */}
        <div className="h-[44vh] lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="3D model of the STRIDE One shoe, rotating to show each component"
            className="h-full w-full lg:h-[80vh]"
          />
        </div>

        {/* scrolling feature blocks */}
        <div className="relative z-10 flex flex-col gap-[30vh] py-[16vh] lg:gap-[40vh] lg:py-[30vh]">
          {BLOCKS.map((b, i) => (
            <div
              key={b.part}
              ref={(el) => {
                blockRefs.current[i] = el;
              }}
              className="max-w-md"
            >
              <p className="text-data mb-4 text-graphite/55">{b.eyebrow}</p>
              <h3 className="text-display-sm">{b.title}</h3>
              <p className="mt-5 leading-relaxed text-graphite/70">{b.copy}</p>
              <dl className="mt-7 border-t border-graphite/15">
                {b.data.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between border-b border-graphite/15 py-3"
                  >
                    <dt className="text-data text-graphite/55">{k}</dt>
                    <dd className="font-mono text-sm">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
