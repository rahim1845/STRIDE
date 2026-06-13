"use client";

import { useMemo, useState } from "react";
import Accordion from "@/components/ui/Accordion";

type Entry = { group: string; q: string; a: string };

const ENTRIES: Entry[] = [
  {
    group: "Getting started",
    q: "How do I get fitted for STRIDE One?",
    a: "Fittings happen at partner rehabilitation clinics during the pilot. After you join the waitlist, our care team books a one-hour assessment with a physiotherapist who measures your gait profile, confirms suitability, and calibrates your first assist profile on the spot.",
  },
  {
    group: "Getting started",
    q: "How long does the gait engine take to learn me?",
    a: "About 11 steps for the initial model, then it keeps refining for roughly two weeks of normal use. You do not have to do anything special — just walk.",
  },
  {
    group: "Getting started",
    q: "Can I wear STRIDE One all day?",
    a: "Yes — it is designed for all-day wear at 1.4 kg per shoe with a pressure-mapped liner. Most pilot users wear it like any shoe and charge it overnight. Take the usual break-in period of a few days, as you would with any new footwear.",
  },
  {
    group: "Getting started",
    q: "What sizes are available?",
    a: "EU 36 through 47, in regular and wide. The liner is heat-mouldable at the clinic for asymmetric feet, AFO users, and post-surgical differences between left and right.",
  },
  {
    group: "Safety",
    q: "What happens if the battery dies while I am rolling?",
    a: "The wheels lock. The locks are spring-engaged and electrically released, so losing power physically cannot leave the wheels free. The shoe becomes a normal, stable shoe and you walk on.",
  },
  {
    group: "Safety",
    q: "Can roll mode go faster than 10 km/h?",
    a: "No. The governor is enforced in the safety controller, below the level of settings, apps, or firmware updates. We are asked this weekly and the answer will stay no — that cap is why physiotherapists trust the product.",
  },
  {
    group: "Safety",
    q: "Is it safe in rain?",
    a: "The shoe is IP54 rated: rain, splashes and dust are fine; submersion is not. In roll mode, the gait engine reads wet-surface grip and lowers the speed cap automatically. Walk mode is unaffected.",
  },
  {
    group: "App",
    q: "Does STRIDE One work without the app?",
    a: "Fully. The shoe is self-contained — modes switch with the heel button, and assist adapts on its own. The app adds telemetry, tuning and reports, but it is never required for safe operation.",
  },
  {
    group: "App",
    q: "Who can see my gait data?",
    a: "You, and no one else by default. Gait processing happens on the shoe and your phone. Sharing with a physiotherapist or family member is opt-in, scoped, and expires after 30 days unless you renew it.",
  },
  {
    group: "App",
    q: "Which phones are supported?",
    a: "iOS 16+ and Android 12+ with Bluetooth 5.0 or newer. Older phones can still use the basic dashboard; live telemetry needs BLE 5.",
  },
  {
    group: "Billing & warranty",
    q: "What does the pilot program cost?",
    a: "Pilot pricing is set per cohort with the partner clinic and announced at assessment — published pricing arrives with general availability. Pilot participants get a 60-day full-refund window and keep their pricing if they continue.",
  },
  {
    group: "Billing & warranty",
    q: "What does the warranty cover?",
    a: "Two years on the chassis, actuators and electronics; one year on the battery to 80% health; liners are consumables and replaceable at clinics. Damage from normal falls is covered — we designed for them, so we stand behind that.",
  },
];

const GROUPS = ["All", ...Array.from(new Set(ENTRIES.map((e) => e.group)))];

export default function SupportFaq() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENTRIES.filter(
      (e) =>
        (group === "All" || e.group === group) &&
        (q === "" ||
          e.q.toLowerCase().includes(q) ||
          e.a.toLowerCase().includes(q))
    );
  }, [query, group]);

  const groupsToRender =
    group === "All"
      ? GROUPS.filter((g) => g !== "All" && filtered.some((e) => e.group === g))
      : [group];

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <label htmlFor="faq-search" className="sr-only">
          Search help articles
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search — e.g. battery, rain, insurance"
          className="w-full max-w-md rounded-full border border-bone/20 bg-transparent px-6 py-3 text-sm text-bone placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              aria-pressed={group === g}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-300 ${
                group === g
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-bone/15 text-muted hover:border-bone/40 hover:text-bone"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {filtered.length === 0 && (
          <p className="text-muted">
            Nothing matches “{query}”. Try a different word, or write to{" "}
            <a
              href="mailto:care@stride.in"
              className="text-bone underline decoration-accent/50 underline-offset-4"
            >
              care@stride.in
            </a>
            .
          </p>
        )}
        {groupsToRender.map((g) => (
          <div key={g}>
            <p className="text-data mb-4 text-accent">{g}</p>
            <Accordion
              items={filtered
                .filter((e) => e.group === g)
                .map((e) => ({ q: e.q, a: e.a }))}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
