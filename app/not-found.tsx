import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-graphite px-6 text-center">
      <svg
        viewBox="0 0 280 120"
        className="w-64 opacity-60"
        aria-hidden="true"
      >
        {/* shoe silhouette — sole, glass upper, exo cuff, deployed wheels */}
        <path
          d="M20,78 Q18,62 44,60 L150,56 Q215,50 248,66 Q262,72 260,80 Q258,90 240,92 L40,92 Q22,90 20,78 Z"
          fill="none"
          stroke="#e8e5df"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <path
          d="M60,60 Q62,30 92,28 Q120,26 128,40 Q134,52 132,58"
          fill="none"
          stroke="#e8e5df"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <path
          d="M150,56 Q160,28 196,30 Q226,34 240,52 Q248,60 248,66"
          fill="none"
          stroke="#e8e5df"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <ellipse cx="76" cy="30" rx="16" ry="7" fill="none" stroke="#e8e5df" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M68,34 L66,58 M84,34 L86,58" stroke="#e8e5df" strokeOpacity="0.4" strokeWidth="1.2" />
        {[64, 116, 168, 220].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="102"
            r="9"
            fill="none"
            stroke="#4fd8e0"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <p className="text-data mt-10 text-accent">404</p>
      <h1 className="text-display mt-4">Wrong turn.</h1>
      <p className="mt-5 max-w-md text-muted">
        The shoe would have caught that.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex rounded-full bg-bone px-7 py-3 text-sm font-medium text-graphite transition-colors duration-300 hover:bg-accent"
      >
        Back home
      </Link>
    </section>
  );
}
