import type { ReactNode } from "react";

export default function GlassPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-bone/10 bg-surface/55 backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}
