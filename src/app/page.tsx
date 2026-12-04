import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { BrandMark, Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

const categories = ["Cold Dry", "Edition", "Mega Can"] as const;

export default function HomePage() {
  return (
    <main>
      <Header />

      <section className="relative min-h-[100svh] overflow-hidden noise">
        <div className="absolute inset-0">
          <Image
            src="/brand/hero.jpg"
            alt="GREATEST nicotine pouches lifestyle"
            fill
            priority
            className="hero-media object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,12,15,0.92)_0%,rgba(10,12,15,0.72)_48%,rgba(10,12,15,0.35)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,12,15,0.35)_0%,rgba(10,12,15,0.15)_40%,rgba(10,12,15,0.88)_100%)]" />
        </div>

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
          <div className="max-w-3xl">
            <p className="animate-rise text-[11px] uppercase tracking-[0.28em] text-ice">
              Official GREATEST B2B partner
            </p>
            <h1 className="animate-rise-delay mt-4 font-[family-name:var(--font-display)] text-5xl font-extrabold leading-[0.92] tracking-tight text-frost sm:text-6xl md:text-7xl lg:text-8xl">
              Mundo Pouch
            </h1>
            <p className="animate-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg">
              Wholesale access to the full GREATEST catalog — built for commercial
              calls, retailer onboarding, and distributor conversations. Pricing is
              shared privately on request.
            </p>
            <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="bg-frost px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-ice"
              >
                View catalog
              </a>
              <a
                href="#contact"
                className="border border-frost/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-frost transition hover:border-ice hover:text-ice"
              >
                Talk wholesale
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-ink-soft py-3">
        <div className="marquee gap-10 text-[11px] uppercase tracking-[0.28em] text-mist">
          {Array.from({ length: 2 }).map((_, loop) => (
            <div key={loop} className="flex gap-10 whitespace-nowrap px-5">
              {[
                "No public pricing",
                "B2B only",
                "Official GREATEST partner",
                "Cold Dry · Arctic · Lemonade · Mango",
                "Mega Can formats",
                "Commercial terms on request",
              ].map((item) => (
                <span key={`${loop}-${item}`}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="partner" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-28">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-ice">Why partners choose us</p>
          <h2 className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-frost md:text-5xl">
            A sales-ready GREATEST catalog for serious B2B conversations.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist">
            Mundo Pouch gives retailers, wholesalers, and distributors a clear view of
            every active GREATEST SKU — strengths, formats, and flavor lines — without
            publishing list prices. Use this site on commercial calls, then request terms.
          </p>
        </div>

        <div className="grid gap-4 self-end">
          {[
            {
              title: "Official product line",
              copy: "Catalog aligned with GREATEST: Cold Dry core, flavor editions, and Mega Can volume formats.",
            },
            {
              title: "Built for wholesale",
              copy: "No consumer checkout. No public prices. Specs and SKUs ready for buyer discussions.",
            },
            {
              title: "Adults only",
              copy: "Nicotine products for age-verified adult markets. Compliant commercial supply only.",
            },
          ].map((item) => (
            <div key={item.title} className="border-l border-ice/40 pl-5">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-frost">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-line bg-[radial-gradient(circle_at_20%_20%,rgba(126,200,227,0.12),transparent_40%),linear-gradient(180deg,#10141a,#0a0c0f)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
          <div className="max-w-2xl">
            <BrandMark />
            <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-ice">
              Brand we distribute
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-frost md:text-4xl">
              Where average ends, GREATEST begins.
            </h2>
            <p className="mt-4 text-mist">
              Dry mint technology. Nordic origin. A focused range retailers can explain
              in seconds — and customers come back for.
            </p>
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

      <section id="catalog" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ice">Product catalog</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-frost md:text-5xl">
            Full GREATEST lineup for wholesale.
          </h2>
          <p className="mt-4 text-mist">
            Specs for commercial conversations. Pricing is intentionally omitted —
            request terms for your market and volume.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-mist">
          {categories.map((category) => (
            <span key={category} className="border border-line px-3 py-2">
              {category} · {products.filter((p) => p.category === category).length} SKUs
            </span>
          ))}
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ink-soft">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-3 md:px-8 md:py-20">
          {[
            ["9", "Active SKUs"],
            ["4–13.28 mg", "Nicotine range"],
            ["20 / 200", "Pouch formats"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-frost md:text-5xl">
                {value}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-mist">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-28">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-ice">Commercial desk</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-frost md:text-5xl">
            Ready to stock GREATEST?
          </h2>
          <p className="mt-4 max-w-md text-mist">
            Share your company details and target volume. We will reply with availability,
            lead times, and confidential wholesale terms.
          </p>
          <div className="mt-8 space-y-3 text-sm text-mist">
            <p>
              Email:{" "}
              <a className="text-frost underline decoration-ice/40 underline-offset-4" href="mailto:sales@mundopouch.com">
                sales@mundopouch.com
              </a>
            </p>
            <p>Markets: wholesale · retail · distribution</p>
            <p>Language: English</p>
          </div>
        </div>
        <ContactForm />
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-frost">
              Mundo Pouch
            </p>
            <p className="mt-2 max-w-xl text-sm text-mist">
              Official B2B partner for GREATEST nicotine pouches. This site is intended
              for age-verified business buyers. Products contain nicotine — a habit-forming
              substance. Not for sale to minors.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-mist/70">
            © {new Date().getFullYear()} Mundo Pouch · Pricing on request
          </p>
        </div>
      </footer>
    </main>
  );
}
