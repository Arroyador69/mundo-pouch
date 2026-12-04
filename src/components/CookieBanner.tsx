"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "mp-cookie-consent";

type Consent = "accepted" | "essential" | null;

export function CookieBanner() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Consent | null;
    setConsent(stored === "accepted" || stored === "essential" ? stored : null);
    setReady(true);
  }, []);

  function save(value: Exclude<Consent, null>) {
    window.localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  }

  if (!ready || consent) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-ink/95 p-4 backdrop-blur-md md:p-5">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-display)] text-lg font-bold text-frost">
            Cookie preferences
          </p>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            We use essential cookies to run this B2B site and remember your consent.
            Optional analytics cookies are only used if you accept. See our{" "}
            <Link href="/cookies" className="underline decoration-ice/50 underline-offset-4">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline decoration-ice/50 underline-offset-4">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => save("essential")}
            className="border border-frost/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-frost transition hover:border-ice hover:text-ice"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => save("accepted")}
            className="bg-frost px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-ice"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
