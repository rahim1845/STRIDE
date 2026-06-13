import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import EngineDiagram from "@/components/technology/EngineDiagram";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "How the STRIDE gait engine works — sense, predict, assist at 200 Hz — plus the wheel-lock safety architecture and pilot program status.",
};

const TIMELINE = [
  {
    state: "done" as const,
    label: "Lab validation",
    detail:
      "2,100 hours of bench and treadmill testing across 14 gait profiles. Completed Q3 2025.",
  },
  {
    state: "live" as const,
    label: "Clinical pilot",
    detail:
      "86 participants across 4 rehabilitation centres in Bengaluru, Pune and Delhi. Running now.",
  },
  {
    state: "next" as const,
    label: "Certification",
    detail:
      "CDSCO medical device registration and CE MDR Class IIa submission in progress. No shortcuts.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        light
        eyebrow="The gait engine"
        title="Sense. Predict. Assist."
        description="The engineering behind a shoe that learns how you move — and moves with you. No magic claimed, only mechanisms."
      />

      {/* how the engine works */}
      <section className="bg-bone text-graphite">
        <div className="container-site grid grid-cols-1 gap-14 pb-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="max-w-xl">
            <h2 className="text-display-sm">
              A loop that runs 200 times every second.
            </h2>
            <div className="mt-8 space-y-6 leading-relaxed text-graphite/75">
              <p>
                Two inertial measurement units — one in the chassis, one at the
                ankle cuff — and a sixteen-zone pressure array under your foot
                stream a complete picture of your stance, swing and load to the
                onboard processor. That is the <strong>sense</strong> step, and
                it never leaves the shoe.
              </p>
              <p>
                A small recurrent model, trained on thousands of hours of
                impaired-gait recordings and fine-tuned on roughly eleven steps
                of yours, estimates what your leg intends to do about 40
                milliseconds before it does it. That is{" "}
                <strong>predict</strong> — early enough to help, never early
                enough to take over.
              </p>
              <p>
                The ankle actuators then add exactly the torque your own
                pattern is missing — lifting the toe through swing for foot
                drop, returning energy at push-off for weakness — up to twelve
                newton-metres, modulated every five milliseconds. That is{" "}
                <strong>assist</strong>. Then the loop runs again.
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <EngineDiagram />
          </div>
        </div>
      </section>

      {/* safety architecture */}
      <section className="bg-bone text-graphite">
        <div className="container-site section-pad border-t border-graphite/10">
          <SectionHeading
            light
            eyebrow="Wheel-lock architecture"
            title="The safety system outranks everything."
            description="Roll mode exists only because the lock architecture earned it. Here is the chain of command inside the shoe."
          />
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="border-l-2 border-graphite/20 pl-6">
              <p className="text-data mb-3 text-graphite/55">
                Layer 1 · Predictive
              </p>
              <p className="leading-relaxed text-graphite/75">
                The gait engine continuously scores your balance envelope. If
                the score trends toward instability — before anything visibly
                happens — roll speed is shaved back smoothly. You feel a gentle
                slow-down, not an intervention.
              </p>
            </div>
            <div className="border-l-2 border-graphite/20 pl-6">
              <p className="text-data mb-3 text-graphite/55">
                Layer 2 · Reactive
              </p>
              <p className="leading-relaxed text-graphite/75">
                If your centre of mass leaves the stable envelope, all four
                wheels brake and mechanically lock within 50 milliseconds,
                turning the shoe back into a planted, stable platform under
                your foot.
              </p>
            </div>
            <div className="border-l-2 border-graphite/20 pl-6">
              <p className="text-data mb-3 text-graphite/55">
                Layer 3 · Mechanical
              </p>
              <p className="leading-relaxed text-graphite/75">
                The locks are spring-engaged and electrically released — so a
                dead battery, a crashed processor or a severed wire all fail
                into the locked state. The unpowered shoe is just a shoe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* designing with the community */}
      <section className="bg-graphite text-bone">
        <div className="container-site section-pad">
          <SectionHeading
            eyebrow="Nothing about us without us"
            title="Designed with the people who will wear it."
          />
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="space-y-6 leading-relaxed text-muted">
              <p>
                Every STRIDE design review has included people with impaired
                gait since week six of the company — not as test subjects at
                the end, but as authors at the beginning. Our community panel
                of 23 advisors — stroke survivors, people with MS, polio
                survivors, two physiotherapists and an accessibility researcher
                — holds a standing veto on safety and dignity decisions.
              </p>
              <p>
                They are the reason the shoe has no visible medical styling,
                the reason assist level is a personal setting and not a
                prescription, and the reason fall alerts are opt-in rather
                than default. They rejected our first three cuff designs.
                They were right every time.
              </p>
            </div>
            <div className="space-y-5">
              {[
                ["23", "community advisors with standing veto"],
                ["3", "cuff designs rejected before the current one"],
                ["100%", "of pilot feedback sessions paid, not voluntary"],
              ].map(([v, k]) => (
                <div
                  key={k}
                  className="flex items-baseline gap-6 border-b border-bone/10 pb-5"
                >
                  <p className="font-mono text-3xl text-accent">{v}</p>
                  <p className="text-sm text-muted">{k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* pilot status timeline */}
      <section className="bg-bone text-graphite">
        <div className="container-site section-pad">
          <SectionHeading
            light
            eyebrow="Where we actually are"
            title="Pilot program status."
            description="We publish this so you do not have to guess. Updated with every milestone."
          />
          <ol className="mt-14 max-w-2xl">
            {TIMELINE.map((t) => (
              <li key={t.label} className="relative flex gap-6 pb-12 last:pb-0">
                <div className="flex flex-col items-center">
                  <span
                    className={`mt-1 block h-3 w-3 rounded-full ${
                      t.state === "done"
                        ? "bg-graphite"
                        : t.state === "live"
                          ? "bg-accent-deep"
                          : "border border-graphite/40 bg-transparent"
                    }`}
                  />
                  <span className="mt-1 w-px flex-1 bg-graphite/20" />
                </div>
                <div>
                  <p className="font-mono text-sm uppercase tracking-data">
                    {t.label}
                    <span
                      className={`ml-3 ${
                        t.state === "done"
                          ? "text-graphite/50"
                          : t.state === "live"
                            ? "text-accent-deep"
                            : "text-graphite/40"
                      }`}
                    >
                      {t.state === "done"
                        ? "— DONE"
                        : t.state === "live"
                          ? "— LIVE"
                          : "— IN PROGRESS"}
                    </span>
                  </p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite/70">
                    {t.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
