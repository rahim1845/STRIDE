import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import SupportFaq from "@/components/support/SupportFaq";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Help with your STRIDE One: getting started, safety, the app, billing and warranty. Real people at care@stride.in.",
};

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Help center"
        title="Here when you need us."
        description="Answers on getting started, safety, the app, and your warranty — searchable, and written by the team that built the shoe."
      />

      <section className="bg-graphite">
        <div className="container-site pb-24">
          <SupportFaq />
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="bg-graphite">
        <div className="container-site section-pad border-t border-bone/[0.07]">
          <SectionHeading
            eyebrow="Contact"
            title="Talk to a person, not a ticket."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-bone/10 bg-surface/50 p-7">
              <p className="text-data mb-3 text-muted">Care team</p>
              <a
                href="mailto:care@stride.in"
                className="font-mono text-sm text-bone underline decoration-accent/50 underline-offset-4 hover:text-accent"
              >
                care@stride.in
              </a>
              <p className="mt-3 text-sm text-muted">
                Replies within one working day. Pilot users get a direct line
                at fitting.
              </p>
            </div>
            <div className="rounded-2xl border border-bone/10 bg-surface/50 p-7">
              <p className="text-data mb-3 text-muted">Clinics</p>
              <p className="font-mono text-sm text-bone">
                Bengaluru · Pune · Delhi
              </p>
              <p className="mt-3 text-sm text-muted">
                In-person help at every partner rehabilitation centre, no
                appointment needed for hardware issues.
              </p>
            </div>
            <div className="rounded-2xl border border-bone/10 bg-surface/50 p-7">
              <p className="text-data mb-3 text-muted">Urgent safety issue</p>
              <a
                href="mailto:safety@stride.in"
                className="font-mono text-sm text-accent underline decoration-accent/50 underline-offset-4"
              >
                safety@stride.in
              </a>
              <p className="mt-3 text-sm text-muted">
                Monitored around the clock. Anything that touches user safety
                goes to an engineer within the hour.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* warranty summary */}
      <section id="warranty" className="bg-bone text-graphite">
        <div className="container-site section-pad">
          <SectionHeading
            light
            eyebrow="Warranty"
            title="Two years, falls included."
          />
          <div className="mt-10 max-w-3xl">
            {[
              ["Chassis, actuators, electronics", "24 months"],
              ["Battery (to 80% health)", "12 months"],
              ["Liners and consumables", "Replaceable at clinics"],
              ["Damage from falls in normal use", "Covered — we designed for them"],
              ["Accidental water submersion", "Not covered (IP54, not IP68)"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex flex-col gap-1 border-b border-graphite/15 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <p className="text-graphite/80">{k}</p>
                <p className="font-mono text-sm">{v}</p>
              </div>
            ))}
            <p className="mt-8 text-sm text-graphite/60">
              The full warranty document travels with your fitting papers and
              lives in the app under Settings → Documents.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
