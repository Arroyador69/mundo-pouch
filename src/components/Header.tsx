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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 md:px-8 md:py-6">
        <Link href="/" className="min-w-0">
          <span className="block font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-frost md:text-2xl">
            {company.brand}
          </span>
          <span className="mt-1 block truncate text-[11px] uppercase tracking-[0.16em] text-mist">
            {company.legalName}
          </span>
        </Link>

        <nav className="flex shrink-0 items-center gap-4 text-sm text-mist md:gap-7">
          <Link href="/#catalog" className="transition hover:text-frost">
            Catalog
          </Link>
          <Link href="/#partner" className="hidden transition hover:text-frost sm:inline">
            Partnership
          </Link>
          <Link
            href="/#contact"
            className="border border-frost/25 bg-frost/5 px-3 py-2 text-frost transition hover:border-ice/50 hover:bg-ice/10 md:px-4"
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
