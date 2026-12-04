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
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-ink/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md md:p-5">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-display)] text-base font-bold text-frost sm:text-lg">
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
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => save("essential")}
            className="btn-secondary w-full justify-center px-4 py-2 text-xs sm:w-auto"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => save("accepted")}
            className="btn-primary w-full justify-center px-4 py-2 text-xs sm:w-auto"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
