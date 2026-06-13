import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import AppShowcase from "@/components/app/AppShowcase";

export const metadata: Metadata = {
  title: "App",
  description:
    "The STRIDE companion app: live gait telemetry, assist tuning, fall alerts, and physiotherapist reports. Your gait data stays yours.",
};

const FEATURES = [
  {
    title: "Live telemetry",
    copy: "Every step streams to your phone over Bluetooth 5.3 — symmetry, cadence, assist torque — visualised in real time and stored on-device.",
  },
  {
    title: "Fall alerts to family",
    copy: "Opt in, choose your people. If STRIDE detects an impact it sends your location to them — and to no one else, ever.",
  },
  {
    title: "Remote physio tuning",
    copy: "Your physiotherapist can review your report and push an adjusted assist profile to your shoes between appointments.",
  },
  {
    title: "Route planning",
    copy: "Maps scored by terrain difficulty — kerb density, gradient, surface — so you know a route works for you before you leave.",
  },
];

export default function AppPage() {
  return (
    <>
      <PageHero
        eyebrow="STRIDE companion app"
        title="Your gait, understood."
        description="Live telemetry, assist tuning, and reports your physiotherapist can actually use. Free with every pair."
      />

      <AppShowcase />

      {/* feature grid */}
      <section className="bg-graphite">
        <div className="container-site section-pad border-t border-bone/[0.07]">
          <SectionHeading
            eyebrow="Everything else it does"
            title="Quiet software for loud lives."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-bone/10 bg-surface/50 p-7"
              >
                <h3 className="font-display text-xl font-semibold">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {f.copy}
                </p>
              </div>
            ))}
          </div>

          {/* store badges */}
          <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row">
            {[
              { store: "App Store", sub: "Download on the" },
              { store: "Google Play", sub: "Get it on" },
            ].map((b) => (
              <a
                key={b.store}
                href="#"
                aria-disabled="true"
                onClick={undefined}
                className="flex items-center gap-3 rounded-xl border border-bone/20 px-5 py-3 transition-colors duration-300 hover:border-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-bone"
                  aria-hidden="true"
                >
                  <path d="M12 2 L20 7 V17 L12 22 L4 17 V7 Z" />
                </svg>
                <span>
                  <span className="block text-[10px] uppercase tracking-wide text-muted">
                    {b.sub}
                  </span>
                  <span className="block font-display text-base font-semibold text-bone">
                    {b.store}
                  </span>
                </span>
              </a>
            ))}
            <p className="text-data self-center text-muted sm:pl-4">
              Available with pilot units
            </p>
          </div>
        </div>
      </section>

      {/* privacy note */}
      <section className="bg-graphite">
        <div className="container-site pb-24">
          <div className="rounded-3xl border border-accent/20 bg-surface/40 p-8 md:p-12">
            <p className="text-data mb-4 text-accent">Privacy</p>
            <p className="max-w-2xl font-display text-2xl font-medium leading-snug text-bone md:text-3xl">
              Your gait data stays yours. On-device processing, share only what
              you choose.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
              Gait analysis runs on the shoe and on your phone — not on our
              servers. Reports leave your device only when you tap share, and
              physiotherapist access expires after 30 days unless you renew
              it. We sell shoes, not data.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
