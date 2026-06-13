"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // hover:hover excludes hybrid touch devices that report a fine pointer
    const fine = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || reduced) return;

    document.body.classList.add("has-custom-cursor");
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    dot.style.display = "block";
    ring.style.display = "block";

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let scale = 1;
    let hovering = false;
    let pressed = false;
    let visible = false;
    let raf = 0;

    const interactive =
      "a, button, [role='button'], input, label, summary, select, textarea";

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        // snap the ring to the entry point so it doesn't fly in from center
        rx = mx;
        ry = my;
        visible = true;
      }
      const t = e.target as HTMLElement | null;
      hovering = !!(t && t.closest(interactive));
    };
    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };
    const onLeave = () => {
      visible = false;
    };
    const onEnter = () => {
      visible = true;
    };

    const tick = () => {
      // dot tracks instantly; ring trails with easing
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      const targetScale = (hovering ? 1.9 : 1) * (pressed ? 0.82 : 1);
      scale += (targetScale - scale) * 0.2;

      const op = visible ? 1 : 0;
      dot.style.opacity = `${op * (hovering ? 0.35 : 1)}`;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      ring.style.opacity = `${op}`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  // white + mix-blend-difference keeps the cursor visible on graphite AND bone
  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[300] hidden h-2 w-2 rounded-full bg-white mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[300] hidden h-9 w-9 rounded-full border border-white mix-blend-difference"
      />
    </>
  );
}
