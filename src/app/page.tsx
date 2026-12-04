import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { BrandMark, Header } from "@/components/Header";
import { PartnerForm } from "@/components/PartnerForm";
import { ProductCard } from "@/components/ProductCard";
import { SiteFooter } from "@/components/SiteFooter";
import { company } from "@/data/company";
import { products } from "@/data/products";

const categories = ["Cold Dry", "Edition", "Mega Can"] as const;

export default function HomePage() {
  return (
    <main>
      <Header />

      <section className="relative min-h-[100svh] overflow-hidden noise border-b border-line">
        <div className="absolute inset-0">
          <Image
            src="/brand/hero.jpg"
            alt="Professional wholesale warehouse ready for GREATEST product distribution"
            fill
            priority
            className="hero-media object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,12,15,0.88)_0%,rgba(10,12,15,0.62)_50%,rgba(10,12,15,0.4)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,12,15,0.45)_0%,rgba(10,12,15,0.2)_40%,rgba(10,12,15,0.9)_100%)]" />
        </div>

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-12 pt-36 sm:px-5 sm:pb-16 sm:pt-40 md:px-8 md:pb-20 md:pt-44">
          <div className="w-full max-w-3xl">
            <p className="animate-rise text-[10px] uppercase tracking-[0.22em] text-ice sm:text-[11px] sm:tracking-[0.28em]">
              Official GREATEST B2B partner
            </p>
            <h1 className="animate-rise-delay mt-3 whitespace-nowrap font-[family-name:var(--font-display)] text-[clamp(1.35rem,7.2vw,1.85rem)] font-extrabold leading-none tracking-tight text-frost sm:mt-4 sm:text-5xl md:text-6xl lg:text-7xl">
              {company.brand}
            </h1>
            <p className="animate-rise-delay mt-2 text-[10px] uppercase leading-snug tracking-[0.08em] text-mist min-[360px]:text-[11px] sm:mt-3 sm:text-sm sm:tracking-[0.14em]">
              {company.legalName}
            </p>
            <p className="animate-rise-delay-2 mt-5 max-w-xl text-[15px] leading-relaxed text-mist sm:mt-6 sm:text-base md:text-lg">
              Wholesale supply from a professional logistics setup — catalog ready
              for commercial calls with retailers, distributors, and partners.
              No public prices: request exact terms, taxes, and landed costs directly.
            </p>
            <div className="animate-rise-delay-2 mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <a href="#catalog" className="btn-primary w-full justify-center sm:w-auto">
                View catalog
              </a>
              <a href="#partner" className="btn-secondary w-full justify-center sm:w-auto">
                Malta partnership
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-7xl px-4 py-14 sm:px-5 sm:py-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ice">Product catalog</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-frost sm:text-4xl md:text-5xl">
            GREATEST lineup for wholesale.
          </h2>
          <p className="mt-4 text-mist">
            Specs for sales conversations. Pricing, taxes, nicotine stamps, and full
            cost breakdowns are shared privately on request.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-mist">
          {categories.map((category) => (
            <span key={category} className="border border-line px-3 py-2">
              {category} · {products.filter((p) => p.category === category).length} SKUs
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-[radial-gradient(circle_at_20%_20%,rgba(126,200,227,0.1),transparent_40%),linear-gradient(180deg,#10141a,#0a0c0f)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="max-w-2xl">
            <BrandMark />
            <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-ice">
              Brand we distribute
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-frost md:text-4xl">
              Where average ends, GREATEST begins.
            </h2>
          </div>
          <a
            href="https://greatestpouch.com"
            target="_blank"
            rel="noreferrer"
            className="border border-frost/25 px-5 py-3 text-sm uppercase tracking-[0.16em] text-frost transition hover:border-ice hover:text-ice"
          >
            Official brand site ↗
          </a>
        </div>
      </section>

      <section id="partner" className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-5 sm:py-16 md:grid-cols-2 md:px-8 md:py-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-ice">Partnership</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-frost sm:text-4xl md:text-5xl">
            Looking for partners — especially in Malta.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist">
            Our priority market right now is <strong className="font-semibold text-frost">Malta</strong>.
            We are also open to partners in the Canary Islands and the wider Alicante
            area. If you are interested, send your email and we will share exact pricing
            and the full commercial structure for your market.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-mist">
            <li className="border-l border-ice/40 pl-4">
              Priority: Malta wholesale opportunity
            </li>
            <li className="border-l border-ice/40 pl-4">
              Also open: Canary Islands &amp; Alicante area
            </li>
            <li className="border-l border-ice/40 pl-4">
              Wholesale prices (ex-tax / net)
            </li>
            <li className="border-l border-ice/40 pl-4">
              Applicable taxes, duties, and fiscal obligations
            </li>
            <li className="border-l border-ice/40 pl-4">
              Nicotine stamp / fiscal stamp costs on the pack
            </li>
            <li className="border-l border-ice/40 pl-4">
              Full landed cost breakdown — with and without taxes
            </li>
          </ul>
        </div>
        <div className="border border-line bg-ink-soft p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-ice">Request information</p>
          <p className="mt-3 text-sm text-mist">
            Leave your email and we will send confidential terms — Malta first, also
            the Canary Islands and the Alicante area.
          </p>
          <PartnerForm />
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-ink-soft">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:gap-12 sm:px-5 sm:py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-ice">Contact</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-frost sm:text-4xl md:text-5xl">
              Talk wholesale.
            </h2>
            <p className="mt-4 max-w-md text-mist">
              Share your company details. We reply with availability, lead times, and
              confidential commercial terms.
            </p>
            <div className="mt-8 space-y-3 text-sm text-mist">
              <p>
                Email:{" "}
                <a
                  className="text-frost underline decoration-ice/40 underline-offset-4"
                  href={`mailto:${company.email}`}
                >
                  {company.email}
                </a>
              </p>
              <p>
                Phone / WhatsApp:{" "}
                <a
                  className="text-frost underline decoration-ice/40 underline-offset-4"
                  href={company.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  {company.phoneDisplay}
                </a>
              </p>
              <p>{company.legalName}</p>
              <p>
                Business ID {company.businessId} · VAT {company.vat}
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
