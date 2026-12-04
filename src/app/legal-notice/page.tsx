import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { addressLines, company } from "@/data/company";

export const metadata: Metadata = {
  title: `Legal Notice | ${company.brand}`,
};

export default function LegalNoticePage() {
  return (
    <LegalPage title="Legal Notice">
      <p>
        In accordance with applicable European Union and Finnish law on information society
        services and e-commerce, the following identifying details are provided for this website.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Website owner
      </h2>
      <ul className="space-y-1">
        <li>
          <strong className="text-frost">Legal name:</strong> {company.legalName}
        </li>
        <li>
          <strong className="text-frost">Business ID (Y-tunnus):</strong> {company.businessId}
        </li>
        <li>
          <strong className="text-frost">VAT number:</strong> {company.vat}
        </li>
        <li>
          <strong className="text-frost">Registered address:</strong>
          <br />
          {addressLines.join(", ")}
        </li>
        <li>
          <strong className="text-frost">Email:</strong> {company.email}
        </li>
        <li>
          <strong className="text-frost">Telephone / WhatsApp:</strong> {company.phoneDisplay}
        </li>
        <li>
          <strong className="text-frost">Website:</strong> {company.brand}
        </li>
      </ul>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Purpose of the website
      </h2>
      <p>
        This website is a business-to-business (B2B) information and catalog site for commercial
        conversations regarding GREATEST nicotine pouch products. It does not offer consumer
        checkout or public retail pricing.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Intellectual property
      </h2>
      <p>
        All content on this website (texts, structure, design, and proprietary materials), unless
        otherwise indicated, belongs to {company.legalName} or is used under license. GREATEST
        trademarks and product imagery remain the property of their respective owners and are
        shown for authorized B2B distribution purposes.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Liability
      </h2>
      <p>
        Information on this website is provided for professional wholesale communication. Product
        availability, specifications, taxes, fiscal stamps, and commercial terms may change and
        are confirmed only in direct correspondence. {company.legalName} is not responsible for
        misuse of the information by third parties or for decisions taken solely on the basis of
        this public catalog without a confirmed commercial offer.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        Age restriction
      </h2>
      <p>
        Nicotine products are intended for adults only. Access and commercial supply are limited
        to age-verified business buyers operating in markets where such products may be lawfully
        traded.
      </p>

      <p className="pt-4 text-xs uppercase tracking-[0.14em] text-mist/70">
        Last updated: 4 December 2026
      </p>
    </LegalPage>
  );
}
