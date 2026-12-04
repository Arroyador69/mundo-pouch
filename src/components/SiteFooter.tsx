import Link from "next/link";
import { addressLines, company } from "@/data/company";

const legalLinks = [
  { href: "/legal-notice", label: "Legal Notice" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-8 md:py-16">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
            {company.brand}
          </p>
          <p className="mt-2 text-sm text-mist">{company.legalName}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mist">
            Official B2B partner for GREATEST nicotine pouches. This website is intended
            for age-verified business buyers. Products contain nicotine — a habit-forming
            substance. Not for sale to minors.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-ice">Company details</p>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            <li>Business ID: {company.businessId}</li>
            <li>VAT: {company.vat}</li>
            <li>
              Tel / WhatsApp:{" "}
              <a className="text-frost underline decoration-ice/40 underline-offset-4" href={`tel:${company.phoneTel}`}>
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{" "}
              <a className="text-frost underline decoration-ice/40 underline-offset-4" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </li>
            {addressLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-ice">Legal & privacy</p>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-frost">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-mist/70 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>EU GDPR compliant · Cookie consent available · Pricing on request</p>
        </div>
      </div>
    </footer>
  );
}
