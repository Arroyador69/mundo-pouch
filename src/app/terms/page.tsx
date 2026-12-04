import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: `Terms of Use | ${company.brand}`,
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>
        By accessing {company.brand}, you agree to these Terms of Use. If you do not agree, please
        do not use the website.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        1. B2B audience
      </h2>
      <p>
        This website is intended for professional buyers, retailers, wholesalers, and distributors.
        It is not a consumer e-commerce store. Nicotine products are for adults only.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        2. No public pricing
      </h2>
      <p>
        Product pages and catalog information are for commercial discussion. Listed specifications
        do not constitute a binding offer. Prices, taxes, duties, nicotine/fiscal stamp costs, and
        other charges are provided only upon request and may vary by market and volume.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        3. Acceptable use
      </h2>
      <p>
        You agree not to misuse the site, attempt unauthorized access, scrape content in a way that
        harms the service, or use information for unlawful purposes. Local laws on nicotine products
        must be respected in your jurisdiction.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        4. Third-party brands
      </h2>
      <p>
        References to GREATEST and related trademarks are for identification of products distributed
        through authorized B2B channels. Ownership remains with the respective rights holders.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        5. Limitation of liability
      </h2>
      <p>
        To the fullest extent permitted by law, {company.legalName} shall not be liable for indirect
        or consequential damages arising from use of this informational website. Binding commercial
        terms apply only when confirmed in writing between the parties.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        6. Governing law
      </h2>
      <p>
        These terms are governed by the laws of Finland, without prejudice to mandatory consumer or
        commercial protections that may apply under EU rules where relevant. Disputes shall be
        submitted to the competent courts of Finland, unless mandatory law provides otherwise.
      </p>

      <h2 className="pt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
        7. Contact
      </h2>
      <p>
        {company.legalName} · {company.email} · {company.phoneDisplay}
      </p>

      <p className="pt-4 text-xs uppercase tracking-[0.14em] text-mist/70">
        Last updated: 4 December 2026
      </p>
    </LegalPage>
  );
}
