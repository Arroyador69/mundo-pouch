import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8 md:py-7">
        <Link href="/" className="group flex items-center gap-3">
          <span className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-frost md:text-2xl">
            Mundo Pouch
          </span>
          <span className="hidden h-4 w-px bg-frost/20 sm:block" />
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-mist sm:block">
            Official GREATEST Partner
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-sm text-mist md:gap-8">
          <Link href="#catalog" className="transition hover:text-frost">
            Catalog
          </Link>
          <Link href="#partner" className="hidden transition hover:text-frost sm:inline">
            Partnership
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-frost/25 bg-frost/5 px-4 py-2 text-frost transition hover:border-ice/50 hover:bg-ice/10"
          >
            Request terms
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
