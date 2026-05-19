"use client";

import { useState, FormEvent } from "react";
import { FORMSPREE_ENDPOINT } from "@/lib/constants";

export default function EmailCapture() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="border-2 border-border bg-background px-5 py-6 sm:px-6">
      <h2 className="font-mono text-[13px] font-semibold uppercase tracking-widest text-foreground">
        Stay updated when Reg Crypto final rules are published.
      </h2>
      <p className="mt-2 text-base text-mutedForeground">
        Regulatory updates only. No spam.
      </p>

      {submitted ? (
        <p
          className="mt-4 text-base italic text-mutedForeground"
          role="status"
        >
          You are subscribed. We will notify you when final rules are published.
        </p>
      ) : (
        <form
          action={FORMSPREE_ENDPOINT}
          method="POST"
          onSubmit={handleSubmit}
          className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end"
        >
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="min-h-11 min-w-0 flex-1 border-0 border-b-2 border-border bg-transparent px-0 py-2 font-serif text-base text-foreground placeholder:text-mutedForeground transition-interactive focus:border-b-4 focus:outline-none"
          />
          <button
            type="submit"
            disabled={submitting}
            className="min-h-11 shrink-0 border-2 border-border bg-foreground px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-widest text-background transition-interactive hover:bg-background hover:text-foreground focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Subscribing…" : "Subscribe"}
          </button>
        </form>
      )}
    </section>
  );
}
