import Image from "next/image";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative overflow-hidden border-t border-line pt-6">
      <div className="relative mb-5 aspect-square overflow-hidden bg-[radial-gradient(circle_at_50%_35%,rgba(126,200,227,0.12),transparent_55%),linear-gradient(180deg,#12161d,#0a0c0f)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain p-6 transition duration-700 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-mist">
        <span>{product.category}</span>
        <span className="h-1 w-1 rounded-full bg-ice/70" />
        <span>{product.format}</span>
        <span className="h-1 w-1 rounded-full bg-ice/70" />
        <span>{product.pouches} pouches</span>
      </div>

      <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-frost md:text-[1.65rem]">
        {product.name}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
        {product.description}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-mist/70">
            Flavor
          </dt>
          <dd className="mt-1 text-frost">{product.flavor}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-mist/70">
            Strength
          </dt>
          <dd className="mt-1 text-frost">{product.strength}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-mist/70">
            Nicotine
          </dt>
          <dd className="mt-1 text-frost">{product.nicotineMg} mg / pouch</dd>
        </div>
      </dl>

      <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-ice/80">
        SKU {product.sku} · Pricing on request
      </p>
    </article>
  );
}
