import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import SpecRow from "@/components/ui/SpecRow";
import Accordion from "@/components/ui/Accordion";
import ProductGallery from "@/components/product/ProductGallery";
import WaitlistForm from "@/components/product/WaitlistForm";

export const metadata: Metadata = {
  title: "STRIDE One — Product",
  description:
    "Robotic assistive footwear with WALK and ROLL modes. Full specifications, safety architecture, and pilot program details.",
};

const SPECS: { label: string; value: string; detail?: string }[] = [
  { label: "Weight", value: "1.4 kg / shoe" },
  { label: "Assist torque", value: "12 Nm peak", detail: "Brushless ankle actuators, both sides" },
  { label: "Battery", value: "14 km roll · 9 hr assist", detail: "Swappable cell under the arch" },
  { label: "Charging", value: "80% in 50 min", detail: "USB-C PD, 100 W" },
  { label: "Max roll speed", value: "10 km/h", detail: "Software-governed, not user-adjustable" },
  { label: "Intent detection", value: "40 ms", detail: "IMU ×2 + 16-zone plantar pressure array" },
  { label: "Control rate", value: "200 Hz" },
  { label: "Ingress rating", value: "IP54", detail: "Rain and dust safe; not for submersion" },
  { label: "Sizes", value: "EU 36 – 47" },
  { label: "Connectivity", value: "Bluetooth 5.3", detail: "Pairs with the STRIDE app, iOS and Android" },
];

const SAFETY = [
  {
    title: "Wheel auto-lock",
    copy: "The gait engine watches your balance 200 times a second. The instant your centre of mass drifts outside the stable envelope, all four wheels brake and lock — faster than a blink, before a wobble becomes a fall.",
    data: "LOCK LATENCY < 50 MS",
  },
  {
    title: "Fall detection",
    copy: "If a fall does happen, STRIDE knows the difference between a stumble and an impact. It locks the wheels, logs the event, and — if you choose — alerts a family member with your location through the app.",
    data: "ALERTS · OPT-IN · E2E ENCRYPTED",
  },
  {
    title: "Reflective ring",
    copy: "A retro-reflective band wraps the full chassis at bumper height — exactly where headlights hit. In roll mode the wheel rims add four points of active light, visible from every angle.",
    data: "VISIBILITY 360° · CLASS 2 REFLECTOR",
  },
];

const FAQ = [
  {
    q: "Will insurance cover STRIDE One?",
    a: "During the pilot program, STRIDE One is supplied directly through participating rehabilitation clinics, and several private insurers in our pilot regions are evaluating it under existing assistive-device categories. We provide the documentation your insurer needs, and our care team will walk you through the claim. We will not pretend this is solved — coverage today depends on your policy and your country.",
  },
  {
    q: "Do I need a prescription?",
    a: "You need an assessment, not a prescription. A physiotherapist — yours or one of ours — confirms that powered ankle assistance is appropriate for your gait pattern and that roll mode is safe for your balance profile. The assessment takes about an hour and is part of every pilot fitting.",
  },
  {
    q: "Who is STRIDE One for?",
    a: "People with foot drop, post-stroke gait impairment, incomplete spinal injuries, MS-related fatigue, and age-related walking fatigue — people who can stand and walk, but for whom walking costs too much. It is not a replacement for a wheelchair, and it is not designed for people who cannot bear weight.",
  },
  {
    q: "How long does it take to learn?",
    a: "Walk mode feels natural within minutes — the engine learns your gait in about 11 steps and assists your own pattern. Roll mode is trained with a physiotherapist over two or three sessions, starting at walking pace with the speed governor lowered. Most pilot users are confident within two weeks.",
  },
  {
    q: "What if it isn't right for me?",
    a: "Pilot participants can return their pair within 60 days for a full refund, no justification required. Mobility equipment that does not fit your life should not cost you anything.",
  },
];

export default function ProductPage() {
  return (
    <>
      <PageHero
        light
        eyebrow="STRIDE One · ₹—,—— · Pilot program"
        title="One shoe. Two ways forward."
        description="Robotic ankle assist when you walk. Powered glide when you need to keep going. Every component below earns its weight."
      />

      <ProductGallery />

      {/* materials */}
      <section className="bg-bone text-graphite">
        <div className="container-site section-pad border-t border-graphite/10">
          <SectionHeading
            light
            eyebrow="Materials"
            title="Medical-grade where it touches you. Aerospace-grade where it doesn't."
          />
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <p className="text-data mb-3 text-graphite/55">Chassis</p>
              <p className="leading-relaxed text-graphite/70">
                Carbon-fibre composite monocoque, cycled through 2 million
                simulated steps in fatigue testing before a single pilot user
                wore one.
              </p>
            </div>
            <div>
              <p className="text-data mb-3 text-graphite/55">Liner</p>
              <p className="leading-relaxed text-graphite/70">
                Pressure-mapped medical foam with an antimicrobial knit sleeve
                — the same class of material used in prosthetic sockets, sized
                for all-day wear.
              </p>
            </div>
            <div>
              <p className="text-data mb-3 text-graphite/55">Exoskeleton</p>
              <p className="leading-relaxed text-graphite/70">
                7075 aluminium struts, anodised, with titanium pivot pins at
                the ankle joint. The parts that work hardest are the parts
                built to outlast the shoe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* specs */}
      <section id="specs" className="bg-bone text-graphite">
        <div className="container-site section-pad border-t border-graphite/10">
          <SectionHeading
            light
            eyebrow="Specifications"
            title="The numbers, all of them."
          />
          <div className="mt-12 max-w-3xl">
            {SPECS.map((s) => (
              <SpecRow
                key={s.label}
                light
                label={s.label}
                value={s.value}
                detail={s.detail}
              />
            ))}
          </div>
        </div>
      </section>

      {/* safety */}
      <section id="safety" className="bg-graphite text-bone">
        <div className="container-site section-pad">
          <SectionHeading
            eyebrow="Safety architecture"
            title="Speed is easy. Stopping is the engineering."
            description="Every fast system in STRIDE One exists downstream of a faster safety system."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAFETY.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-bone/10 bg-surface/60 p-7"
              >
                <h3 className="font-display text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {s.copy}
                </p>
                <p className="text-data mt-6 text-accent">{s.data}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="bg-bone text-graphite">
        <div className="container-site section-pad">
          <SectionHeading
            light
            eyebrow="Questions"
            title="Asked by real people, answered without spin."
          />
          <div className="mt-12 max-w-3xl">
            <Accordion light items={FAQ} />
          </div>
        </div>
      </section>

      {/* waitlist cta */}
      <section id="waitlist" className="bg-graphite text-bone">
        <div className="container-site section-pad text-center">
          <p className="text-data mb-6 text-accent">Pilot program</p>
          <h2 className="text-display-sm mx-auto max-w-2xl">
            The first thousand pairs go to the people who need them most.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted">
            Join the waitlist and we will contact you when fittings open at a
            clinic near you. Priority goes to assessed clinical need, not
            position in the queue.
          </p>
          <div className="mt-10">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
