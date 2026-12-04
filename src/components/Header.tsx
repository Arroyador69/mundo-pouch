import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function Header({ solid = false }: { solid?: boolean }) {
  return (
    <header
      className={
        solid
          ? "sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-md"
          : "absolute inset-x-0 top-0 z-30"
      }
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-5 sm:py-4 md:px-8 md:py-6">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="min-w-0">
            <span className="block font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-frost sm:text-xl md:text-2xl">
              {company.brand}
            </span>
            <span className="mt-1 hidden whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-mist sm:block">
              {company.legalName}
            </span>
          </Link>

          <nav className="flex shrink-0 items-center gap-2.5 text-sm text-mist sm:gap-4 md:gap-7">
            <Link href="/#catalog" className="transition hover:text-frost">
              Catalog
            </Link>
            <Link href="/#partner" className="hidden transition hover:text-frost md:inline">
              Partnership
            </Link>
            <Link
              href="/#contact"
              className="border border-frost/25 bg-frost/5 px-2.5 py-1.5 text-frost transition hover:border-ice/50 hover:bg-ice/10 sm:px-3 sm:py-2 md:px-4"
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Full legal name on its own row for small phones — never truncated */}
        <p className="mt-2 whitespace-nowrap text-[clamp(0.58rem,2.9vw,0.72rem)] uppercase leading-none tracking-[0.04em] text-mist sm:hidden">
          {company.legalName}
        </p>
      </div>
    </header>
  );
}

export function BrandMark() {
  return (
    <Image
      src="/brand/logo.png"
      alt="GREATEST"
      width={180}
      height={150}
      className="h-auto w-28 opacity-90 md:w-36"
      priority
    />
  );
}
