import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import MarkdownProse from "@/components/ui/MarkdownProse";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that govern your use of STRIDE products, the pilot program, and the companion app.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal · Updated 02 June 2026"
        title="Terms of service"
        description="The agreement between you and STRIDE Mobility for the website, the pilot program, and the app."
      />
      <section className="bg-graphite">
        <div className="container-site pb-28">
          <MarkdownProse>
            <h2>1. What these terms cover</h2>
            <p>
              These terms apply to the STRIDE website, the STRIDE companion
              app, and participation in the STRIDE One pilot program. Buying
              or being fitted with hardware adds a separate supply agreement,
              which you receive and sign at your fitting.
            </p>

            <h2>2. The pilot program</h2>
            <ul>
              <li>
                Participation requires a clinical suitability assessment.
                STRIDE and the assessing physiotherapist may decline a fitting
                on safety grounds; that judgement is final.
              </li>
              <li>
                Pilot units may receive mandatory safety firmware updates.
                Declining a safety update suspends roll mode until it is
                applied.
              </li>
              <li>
                You may withdraw within 60 days of fitting for a full refund,
                without justification.
              </li>
            </ul>

            <h2>3. Intended use</h2>
            <p>
              STRIDE One is an assistive device for adults assessed as able to
              bear weight and walk with assistance. It is not a toy, not a
              sports vehicle, and not a substitute for prescribed mobility
              equipment. Roll mode is governed at 10 km/h; attempting to
              defeat the governor or the wheel-lock system voids the warranty
              and ends pilot participation.
            </p>

            <h2>4. The app</h2>
            <p>
              The app is licensed to you, not sold, for use with your STRIDE
              hardware. You may not reverse-engineer the safety controller
              interfaces. Features described as &ldquo;pilot&rdquo; may change
              as the program learns.
            </p>

            <h2>5. Liability</h2>
            <p>
              Nothing in these terms limits liability that cannot lawfully be
              limited, including for death or personal injury caused by our
              negligence or by a defective product. Beyond that, our liability
              is capped at the price you paid for the hardware and services in
              the preceding twelve months.
            </p>

            <h2>6. Governing law</h2>
            <p>
              These terms are governed by the laws of India, with courts in
              Bengaluru holding jurisdiction. If a clause is found
              unenforceable, the rest survive.
            </p>

            <h2>7. Contact</h2>
            <p>
              Questions about these terms:{" "}
              <a href="mailto:legal@stride.in">legal@stride.in</a>.
            </p>
          </MarkdownProse>
        </div>
      </section>
    </>
  );
}
