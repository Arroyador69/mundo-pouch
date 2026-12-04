"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const company = String(data.get("company") || "");
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`B2B inquiry — ${company || "Mundo Pouch"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:sales@mundopouch.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      <label className="grid gap-2 text-sm">
        <span className="text-mist">Full name</span>
        <input
          required
          name="name"
          className="rounded-none border border-line bg-ink-soft px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="Alex Rivera"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mist">Company</span>
        <input
          required
          name="company"
          className="rounded-none border border-line bg-ink-soft px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="Retail / wholesale company"
        />
      </label>
      <label className="grid gap-2 text-sm md:col-span-2">
        <span className="text-mist">Work email</span>
        <input
          required
          type="email"
          name="email"
          className="rounded-none border border-line bg-ink-soft px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="you@company.com"
        />
      </label>
      <label className="grid gap-2 text-sm md:col-span-2">
        <span className="text-mist">What do you need?</span>
        <textarea
          required
          name="message"
          rows={5}
          className="rounded-none border border-line bg-ink-soft px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="Tell us about your market, volume, and the GREATEST SKUs you want to stock."
        />
      </label>
      <div className="md:col-span-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center bg-frost px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-ice"
        >
          Request commercial terms
        </button>
        {sent ? (
          <p className="mt-3 text-sm text-ice">
            Opening your email client… If nothing opens, write to sales@mundopouch.com.
          </p>
        ) : (
          <p className="mt-3 text-sm text-mist">
            No public pricing. Wholesale terms are shared directly with qualified partners.
          </p>
        )}
      </div>
    </form>
  );
}
