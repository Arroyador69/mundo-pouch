import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function Header({ solid = false }: { solid?: boolean }) {
  return (
    <header
      className={
        solid
          ? "sticky top-0 z-40 border-b border-white/10 bg-black"
          : "absolute inset-x-0 top-0 z-40 border-b border-white/10 bg-black md:bg-black/95"
      }
    >
      <div className="mx-auto max-w-7xl px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 md:px-8 md:py-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="min-w-0 w-full md:w-auto md:flex-1">
            <div className="flex items-center justify-between gap-3 md:block">
              <Link href="/" className="min-w-0 shrink">
                <span className="block font-[family-name:var(--font-display)] text-[1.05rem] font-extrabold tracking-tight text-white min-[360px]:text-lg sm:text-xl md:text-2xl">
                  {company.brand}
                </span>
              </Link>

              <nav className="flex shrink-0 items-center gap-2 text-xs text-white/75 min-[360px]:gap-2.5 min-[360px]:text-sm md:hidden">
                <Link href="/#catalog" className="whitespace-nowrap transition hover:text-white">
                  Catalog
                </Link>
                <Link
                  href="/#partner"
                  className="hidden whitespace-nowrap transition hover:text-white min-[400px]:inline"
                >
                  Partnership
                </Link>
                <Link
                  href="/#contact"
                  className="whitespace-nowrap border border-white/35 bg-white/5 px-2 py-1.5 text-white transition hover:border-ice hover:bg-white/10 min-[360px]:px-2.5"
                >
                  Contact
                </Link>
              </nav>
            </div>

            <p className="mt-1.5 max-w-full text-[0.62rem] uppercase leading-snug tracking-[0.05em] text-white/65 min-[360px]:text-[0.68rem] sm:text-[0.72rem] md:mt-1 md:text-[11px] md:tracking-[0.14em]">
              {company.legalName}
            </p>
          </div>

          <nav className="hidden shrink-0 items-center gap-6 text-sm text-white/75 md:flex md:gap-7">
            <Link href="/#catalog" className="transition hover:text-white">
              Catalog
            </Link>
            <Link href="/#partner" className="transition hover:text-white">
              Partnership
            </Link>
            <Link
              href="/#contact"
              className="border border-white/35 bg-white/5 px-4 py-2 text-white transition hover:border-ice hover:bg-white/10"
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
