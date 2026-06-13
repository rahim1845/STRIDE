"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="mx-auto max-w-md text-center">
        <p className="font-mono text-sm uppercase tracking-data text-accent">
          You are on the list
        </p>
        <p className="mt-4 text-muted">
          We will write to you when the pilot program opens in your city. No
          newsletters, no noise — just the one email that matters.
        </p>
      </div>
    );
  }

  return (
    <form
      className="mx-auto flex w-full max-w-md flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
    >
      <label htmlFor="waitlist-email" className="sr-only">
        Email address
      </label>
      <input
        id="waitlist-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="w-full flex-1 rounded-full border border-bone/20 bg-transparent px-6 py-3 text-sm text-bone placeholder:text-muted/60 focus:border-accent focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-bone px-7 py-3 text-sm font-medium text-graphite transition-colors duration-300 hover:bg-accent"
      >
        Join the waitlist
      </button>
    </form>
  );
}
