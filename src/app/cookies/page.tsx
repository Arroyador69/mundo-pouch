import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: `Cookie Policy | ${company.brand}`,
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy">
      <p>
        This Cookie Policy explains how {company.legalName} uses cookies and similar technologies
        on {company.brand}, in line with the ePrivacy Directive and the GDPR.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        What are cookies?
      </h2>
      <p>
        Cookies are small text files stored on your device when you visit a website. They can be
        essential for the site to work, or used for preferences and analytics if you allow them.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Cookies we use
      </h2>
      <div className="overflow-x-auto border border-line">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="bg-ink-soft text-frost">
            <tr>
              <th className="px-3 py-2 font-semibold">Cookie / storage</th>
              <th className="px-3 py-2 font-semibold">Purpose</th>
              <th className="px-3 py-2 font-semibold">Duration</th>
              <th className="px-3 py-2 font-semibold">Type</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-line">
              <td className="px-3 py-2">mp-cookie-consent</td>
              <td className="px-3 py-2">Stores your cookie preference (essential / accepted)</td>
              <td className="px-3 py-2">Until cleared</td>
              <td className="px-3 py-2">Essential</td>
            </tr>
            <tr className="border-t border-line">
              <td className="px-3 py-2">Hosting / security (platform)</td>
              <td className="px-3 py-2">
                Technical cookies that may be set by our hosting provider to deliver and protect
                the website
              </td>
              <td className="px-3 py-2">Session / short-term</td>
              <td className="px-3 py-2">Essential</td>
            </tr>
            <tr className="border-t border-line">
              <td className="px-3 py-2">Optional analytics</td>
              <td className="px-3 py-2">
                Only if enabled after you choose “Accept all”. Used to understand aggregate traffic.
              </td>
              <td className="px-3 py-2">As configured by the tool</td>
              <td className="px-3 py-2">Optional (consent)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Managing cookies
      </h2>
      <p>
        On your first visit you can choose <strong className="text-frost">Essential only</strong> or{" "}
        <strong className="text-frost">Accept all</strong>. You can clear site data in your browser
        settings at any time to reset the banner. Essential cookies cannot be refused if you wish
        to use the website, because they are required for basic operation and consent storage.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Contact
      </h2>
      <p>
        Questions about cookies or privacy: {company.email} · {company.phoneDisplay}
      </p>

      <p className="pt-4 text-xs uppercase tracking-[0.14em] text-mist/70">
        Last updated: 4 December 2026
      </p>
    </LegalPage>
  );
}
