import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Company",
  description:
    "We build mobility, not gadgets. The story, values, team and open roles at STRIDE Mobility.",
};

const TEAM = [
  {
    name: "Aditi Rao",
    role: "Co-founder · CEO",
    line: "EX-PROSTHETICS PM · 11 YRS IN REHAB TECH",
  },
  {
    name: "Farhan Qureshi",
    role: "Co-founder · CTO",
    line: "THE NOTEBOOK SKETCH WAS HIS",
  },
  {
    name: "Meera Lakshminarayan",
    role: "Head of Clinical",
    line: "NEUROPHYSIOTHERAPIST · 2,000+ GAIT ASSESSMENTS",
  },
  {
    name: "Dev Bhattacharya",
    role: "Lead, Gait Engine",
    line: "CONTROL SYSTEMS · FORMERLY AGRI-ROBOTICS",
  },
  {
    name: "Sana Kulkarni",
    role: "Head of Design",
    line: "INDUSTRIAL DESIGN · ALLERGIC TO MEDICAL BEIGE",
  },
  {
    name: "Joseph Varghese",
    role: "Community & Access",
    line: "STROKE SURVIVOR · PILOT USER 0001",
  },
];

const ROLES = [
  {
    title: "Senior Embedded Engineer",
    meta: "Bengaluru · Full-time",
    desc: "Own the actuator control firmware. Hard real-time, safety-rated, and worn by someone's mother.",
  },
  {
    title: "Clinical Research Associate",
    meta: "Pune · Full-time",
    desc: "Run pilot cohorts with our partner rehab centres and keep our evidence honest.",
  },
  {
    title: "Mechanical Engineer, Drivetrain",
    meta: "Bengaluru · Full-time",
    desc: "Make the wheel module lighter, quieter, and impossible to fail unsafely.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="STRIDE Mobility"
        title="We build mobility, not gadgets."
        description="Started from a notebook sketch. Rebuilt around the people exoskeletons price out."
      />

      {/* founding story */}
      <section className="bg-graphite">
        <div className="container-site pb-24">
          <div className="max-w-2xl space-y-6 leading-relaxed text-muted">
            <p>
              STRIDE started in 2022 as a sketch in a mechanical engineer&apos;s
              notebook — a shoe with wheels that could not fall over, drawn the
              week after Farhan&apos;s grandfather stopped leaving the house.
              He had recovered from his stroke, officially. He could walk,
              officially. But every trip to the market cost him so much energy
              and fear that he quietly stopped making it.
            </p>
            <p>
              The first prototype was honest and ugly: a sandal bolted to a
              skateboard truck, a hobby servo, a battery in a sock. It proved
              one thing — assistance at the ankle, arriving at the right
              millisecond, changes what a body believes it can do. Everything
              since has been the unglamorous work of making that millisecond
              reliable, affordable, and safe enough to trust with a stranger&apos;s
              balance.
            </p>
            <p>
              We rebuilt the company around one observation: medical
              exoskeletons work, and almost no one who needs them can buy
              them. A ₹40-lakh device that insurance ignores is a museum
              piece. So we design backwards from a different number — the
              price of a good wheelchair — and refuse features that break it.
            </p>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="bg-bone text-graphite">
        <div className="container-site section-pad">
          <SectionHeading light eyebrow="What we refuse to trade" title="Three commitments." />
          <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
            {[
              [
                "Dignity over spectacle",
                "No demo-day theatrics with a person as a prop. Our advisors hold a veto, our pilots are paid, and the product looks like footwear, not equipment.",
              ],
              [
                "Safety before speed",
                "Every feature ships after the failure analysis, not before. The wheels lock when anything is uncertain — including us.",
              ],
              [
                "Affordable by design",
                "Cost is an engineering constraint from day one, not a discount at the end. If a part doubles the price, the part is wrong.",
              ],
            ].map(([t, c]) => (
              <div key={t}>
                <h3 className="font-display text-2xl font-semibold">{t}</h3>
                <p className="mt-4 leading-relaxed text-graphite/70">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* team */}
      <section className="bg-graphite">
        <div className="container-site section-pad">
          <SectionHeading
            eyebrow="The team"
            title="Small, senior, and personally invested."
          />
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
            {TEAM.map((m, i) => (
              <div key={m.name}>
                <div
                  aria-hidden="true"
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-bone/15"
                  style={{
                    background: `conic-gradient(from ${i * 60}deg, #1e2127, #2c3038, #1e2127)`,
                  }}
                >
                  <span className="font-display text-xl font-semibold text-bone/70">
                    {m.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {m.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{m.role}</p>
                <p className="text-data mt-3 text-muted/80">{m.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* careers */}
      <section id="careers" className="bg-graphite">
        <div className="container-site section-pad border-t border-bone/[0.07]">
          <SectionHeading
            eyebrow="Careers"
            title="Work on something your family will use."
          />
          <div className="mt-12 max-w-3xl">
            {ROLES.map((r) => (
              <div
                key={r.title}
                className="group flex flex-col gap-2 border-b border-bone/10 py-6 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold transition-colors duration-300 group-hover:text-accent">
                    {r.title}
                  </h3>
                  <p className="mt-1 max-w-md text-sm text-muted">{r.desc}</p>
                </div>
                <p className="text-data shrink-0 text-muted">{r.meta}</p>
              </div>
            ))}
            <p className="mt-8 text-sm text-muted">
              Apply with anything that shows how you think:{" "}
              <a
                href="mailto:work@stride.in"
                className="text-bone underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
              >
                work@stride.in
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* press */}
      <section id="press" className="bg-graphite">
        <div className="container-site pb-24">
          <div className="rounded-3xl border border-bone/10 bg-surface/40 p-8 md:p-10">
            <p className="text-data mb-3 text-accent">Press</p>
            <p className="max-w-xl text-muted">
              Writing about assistive tech, the pilot program, or mobility
              policy? We answer quickly and connect you with pilot users who
              chose to speak — never ones we volunteered.
            </p>
            <a
              href="mailto:press@stride.in"
              className="mt-5 inline-block font-mono text-sm text-bone underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
            >
              press@stride.in
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
