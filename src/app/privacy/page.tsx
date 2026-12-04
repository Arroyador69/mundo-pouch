import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { addressLines, company } from "@/data/company";

export const metadata: Metadata = {
  title: `Privacy Policy | ${company.brand}`,
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This Privacy Policy explains how {company.legalName} (“we”, “us”) processes personal data
        when you use {company.brand}, in accordance with the EU General Data Protection Regulation
        (GDPR) and applicable Finnish data protection law.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        1. Data controller
      </h2>
      <ul className="space-y-1">
        <li>{company.legalName}</li>
        <li>Business ID: {company.businessId} · VAT: {company.vat}</li>
        <li>{addressLines.join(", ")}</li>
        <li>
          Email: {company.email} · Tel: {company.phoneDisplay}
        </li>
      </ul>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        2. Data we collect
      </h2>
      <p>Depending on how you contact us, we may process:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>Identity and contact data (name, email, company, phone)</li>
        <li>Commercial inquiry content you submit via forms or email/WhatsApp</li>
        <li>Technical data strictly necessary for the website to function (e.g. cookie consent choice)</li>
        <li>Optional analytics data only if you accept non-essential cookies</li>
      </ul>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        3. Purposes and legal bases
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-frost">Responding to B2B inquiries and partnership requests</strong> —
          legitimate interests and/or steps prior to a contract (Art. 6(1)(b)/(f) GDPR).
        </li>
        <li>
          <strong className="text-frost">Operating and securing the website</strong> — legitimate
          interests (Art. 6(1)(f) GDPR).
        </li>
        <li>
          <strong className="text-frost">Cookie preferences / optional analytics</strong> — consent
          (Art. 6(1)(a) GDPR), where required.
        </li>
        <li>
          <strong className="text-frost">Legal compliance</strong> — legal obligation (Art. 6(1)(c) GDPR).
        </li>
      </ul>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        4. Retention
      </h2>
      <p>
        Inquiry data is kept only as long as needed to handle the commercial relationship and any
        related legal obligations, then deleted or anonymized. Cookie consent choices are stored
        locally in your browser until you clear them or change preferences.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        5. Recipients and transfers
      </h2>
      <p>
        Data may be processed by service providers that host this website or enable email/communications,
        under appropriate agreements. Where data is transferred outside the EEA, we rely on
        appropriate safeguards (such as Standard Contractual Clauses) as required by GDPR.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        6. Your rights
      </h2>
      <p>You may request access, rectification, erasure, restriction, objection, and data portability
        where applicable, and withdraw consent at any time without affecting prior lawful processing.
        Contact us at {company.email}. You also have the right to lodge a complaint with your local
        supervisory authority (in Finland: the Office of the Data Protection Ombudsman).
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        7. Security
      </h2>
      <p>
        We apply reasonable technical and organizational measures to protect personal data against
        unauthorized access, loss, or alteration.
      </p>

      <p className="pt-4 text-xs uppercase tracking-[0.14em] text-mist/70">
        Last updated: 4 December 2026
      </p>
    </LegalPage>
  );
}
