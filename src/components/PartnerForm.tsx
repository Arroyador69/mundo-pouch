"use client";

import { FormEvent, useState } from "react";
import { company } from "@/data/company";

export function PartnerForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const companyName = String(data.get("company") || "");
    const market = String(data.get("market") || "Malta");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(
      `${market} partnership inquiry — ${companyName || name}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${companyName}`,
        `Market: ${market}`,
        "",
        "Request: wholesale pricing, taxes/duties, nicotine stamp / fiscal stamp costs,",
        "and full landed cost breakdown (ex-tax and with applicable charges).",
        "",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4">
      <label className="grid gap-2 text-sm">
        <span className="text-mist">Full name</span>
        <input
          required
          name="name"
          className="border border-line bg-ink px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="Your name"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mist">Email</span>
        <input
          required
          type="email"
          name="email"
          className="border border-line bg-ink px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="you@company.com"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mist">Company</span>
        <input
          name="company"
          className="border border-line bg-ink px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="Company in Malta / Canary Islands / Alicante"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mist">Market of interest</span>
        <select
          name="market"
          defaultValue="Malta"
          className="border border-line bg-ink px-4 py-3 text-frost outline-none transition focus:border-ice/50"
        >
          <option value="Malta">Malta (priority)</option>
          <option value="Canary Islands">Canary Islands</option>
          <option value="Alicante">Alicante</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mist">Message</span>
        <textarea
          name="message"
          rows={4}
          className="border border-line bg-ink px-4 py-3 text-frost outline-none transition focus:border-ice/50"
          placeholder="Tell us about your retail/wholesale activity in Malta, the Canary Islands, or Alicante."
          defaultValue="I am interested in becoming a partner in Malta. Please send exact pricing, tax information, nicotine stamp / fiscal stamp costs on the pack, and the full cost structure with and without taxes."
        />
      </label>
      <button
        type="submit"
        className="justify-self-start bg-frost px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-ice"
      >
        Request Malta terms
      </button>
      {sent ? (
        <p className="text-sm text-ice">
          Opening your email client… If nothing opens, write to {company.email}.
        </p>
      ) : (
        <p className="text-sm text-mist">
          We reply with confidential pricing and the exact cost structure for your market.
        </p>
      )}
    </form>
  );
}
