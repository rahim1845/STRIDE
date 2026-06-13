"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/** sense → predict → assist loop, drawn on scroll */
export default function EngineDiagram() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const svg = ref.current;
    if (!svg) return;
    const paths = svg.querySelectorAll<SVGPathElement | SVGCircleElement>(
      "[data-draw]"
    );
    if (reduced) return;

    const lens: number[] = [];
    paths.forEach((p, i) => {
      const len =
        p instanceof SVGPathElement
          ? p.getTotalLength()
          : 2 * Math.PI * Number(p.getAttribute("r") || 0);
      lens[i] = len;
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });
    const labels = svg.querySelectorAll<SVGGElement>("[data-label]");
    labels.forEach((l) => (l.style.opacity = "0"));

    const st = ScrollTrigger.create({
      trigger: svg,
      start: "top 80%",
      end: "top 25%",
      onUpdate: (s) => {
        paths.forEach((p, i) => {
          p.style.strokeDashoffset = `${lens[i] * (1 - s.progress)}`;
        });
        labels.forEach((l, i) => {
          const gate = (i + 1) / (labels.length + 1);
          l.style.opacity = s.progress > gate ? "1" : "0";
          l.style.transition = "opacity 0.4s";
        });
      },
    });
    return () => st.kill();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 720 300"
      className="w-full max-w-3xl"
      role="img"
      aria-label="Diagram of the gait engine loop: sense, predict, assist, repeated 200 times per second"
    >
      {/* loop arcs */}
      <path
        data-draw
        d="M 160 150 A 200 110 0 0 1 560 150"
        fill="none"
        stroke="#16181d"
        strokeWidth="1.5"
      />
      <path
        data-draw
        d="M 560 150 A 200 110 0 0 1 160 150"
        fill="none"
        stroke="#16181d"
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
      {/* nodes */}
      <circle data-draw cx="160" cy="150" r="56" fill="none" stroke="#16181d" strokeWidth="1.5" />
      <circle data-draw cx="360" cy="68" r="56" fill="none" stroke="#16181d" strokeWidth="1.5" />
      <circle data-draw cx="560" cy="150" r="56" fill="none" stroke="var(--accent-deep)" strokeWidth="2" />
      <g data-label>
        <text x="160" y="146" textAnchor="middle" className="fill-graphite font-mono" fontSize="13" style={{ textTransform: "uppercase", letterSpacing: "0.14em" }}>
          Sense
        </text>
        <text x="160" y="166" textAnchor="middle" fill="#16181d" opacity="0.55" fontSize="10" fontFamily="monospace">
          IMU ×2 · 16-zone sole
        </text>
      </g>
      <g data-label>
        <text x="360" y="64" textAnchor="middle" className="fill-graphite font-mono" fontSize="13" style={{ textTransform: "uppercase", letterSpacing: "0.14em" }}>
          Predict
        </text>
        <text x="360" y="84" textAnchor="middle" fill="#16181d" opacity="0.55" fontSize="10" fontFamily="monospace">
          intent in 40 ms
        </text>
      </g>
      <g data-label>
        <text x="560" y="146" textAnchor="middle" fill="var(--accent-deep)" fontSize="13" fontFamily="monospace" style={{ textTransform: "uppercase", letterSpacing: "0.14em" }}>
          Assist
        </text>
        <text x="560" y="166" textAnchor="middle" fill="#16181d" opacity="0.55" fontSize="10" fontFamily="monospace">
          0–12 Nm · per step
        </text>
      </g>
      <g data-label>
        <text x="360" y="262" textAnchor="middle" fill="#16181d" opacity="0.65" fontSize="11" fontFamily="monospace" style={{ letterSpacing: "0.18em" }}>
          LOOP RATE · 200 HZ
        </text>
      </g>
    </svg>
  );
}
