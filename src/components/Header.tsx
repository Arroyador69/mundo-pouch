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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-5 sm:py-5 md:px-8 md:py-6">
        <Link href="/" className="min-w-0 flex-1">
          <span className="block truncate font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-frost sm:text-xl md:text-2xl">
            {company.brand}
          </span>
          <span className="mt-1 block truncate text-[10px] uppercase tracking-[0.12em] text-mist sm:text-[11px] sm:tracking-[0.16em]">
            {company.legalName}
          </span>
        </Link>

        <nav className="flex shrink-0 items-center gap-3 text-sm text-mist sm:gap-4 md:gap-7">
          <Link href="/#catalog" className="transition hover:text-frost">
            Catalog
          </Link>
          <Link href="/#partner" className="hidden transition hover:text-frost sm:inline">
            Partnership
          </Link>
          <Link
            href="/#contact"
            className="border border-frost/25 bg-frost/5 px-2.5 py-2 text-frost transition hover:border-ice/50 hover:bg-ice/10 sm:px-3 md:px-4"
          >
            Contact
          </Link>
        </nav>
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
