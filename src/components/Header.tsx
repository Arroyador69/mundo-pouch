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
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-5 md:px-8 md:py-5">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-8">
          {/* Brand block — always owns its own vertical space */}
          <div className="min-w-0 w-full md:w-auto md:flex-1">
            <div className="flex items-center justify-between gap-3 md:block">
              <Link href="/" className="min-w-0 shrink">
                <span className="block font-[family-name:var(--font-display)] text-[1.05rem] font-extrabold tracking-tight text-frost min-[360px]:text-lg sm:text-xl md:text-2xl">
                  {company.brand}
                </span>
              </Link>

              {/* Compact nav only on small / mid phones */}
              <nav className="flex shrink-0 items-center gap-2 text-xs text-mist min-[360px]:gap-2.5 min-[360px]:text-sm md:hidden">
                <Link href="/#catalog" className="whitespace-nowrap transition hover:text-frost">
                  Catalog
                </Link>
                <Link href="/#partner" className="hidden whitespace-nowrap transition hover:text-frost min-[400px]:inline">
                  Partnership
                </Link>
                <Link
                  href="/#contact"
                  className="whitespace-nowrap border border-frost/25 bg-frost/5 px-2 py-1.5 text-frost transition hover:border-ice/50 hover:bg-ice/10 min-[360px]:px-2.5"
                >
                  Contact
                </Link>
              </nav>
            </div>

            {/* Legal name on its own full-width line — never beside the nav */}
            <p className="mt-1.5 max-w-full text-[0.62rem] uppercase leading-snug tracking-[0.05em] text-mist min-[360px]:text-[0.68rem] sm:text-[0.72rem] md:mt-1 md:text-[11px] md:tracking-[0.14em]">
              {company.legalName}
            </p>
          </div>

          {/* Full nav from tablet/desktop up */}
          <nav className="hidden shrink-0 items-center gap-6 text-sm text-mist md:flex md:gap-7">
            <Link href="/#catalog" className="transition hover:text-frost">
              Catalog
            </Link>
            <Link href="/#partner" className="transition hover:text-frost">
              Partnership
            </Link>
            <Link
              href="/#contact"
              className="border border-frost/25 bg-frost/5 px-4 py-2 text-frost transition hover:border-ice/50 hover:bg-ice/10"
            >
              Contact
            </Link>
          </nav>
        </div>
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
