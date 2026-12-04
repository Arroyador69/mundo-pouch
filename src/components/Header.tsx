"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { company } from "@/data/company";

const navLinks = [
  { href: "/#catalog", label: "Catalog" },
  { href: "/#partner", label: "Partnership" },
  { href: "/#contact", label: "Contact" },
] as const;

export function Header({ solid = false }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      className={
        solid
          ? "sticky top-0 z-40 border-b border-white/10 bg-black"
          : "absolute inset-x-0 top-0 z-40 border-b border-white/10 bg-black md:bg-black/95"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 md:px-8 md:py-4">
        <Link href="/" className="min-w-0" onClick={closeMenu}>
          <span className="block font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-white sm:text-xl md:text-2xl">
            {company.brand}
          </span>
          <span className="mt-1 block text-[0.58rem] uppercase leading-[1.2] tracking-[0.05em] text-white/65 min-[360px]:text-[0.65rem] sm:text-[0.72rem] md:text-[11px] md:tracking-[0.14em]">
            <span className="block">{company.legalNameLines[0]}</span>
            <span className="block">{company.legalNameLines[1]}</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm text-white/75 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.label === "Contact"
                  ? "border border-white/35 bg-white/5 px-4 py-2 text-white transition hover:border-ice hover:bg-white/10"
                  : "transition hover:text-white"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-white transition ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-white transition ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-white transition ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        className={`border-t border-white/10 bg-black md:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="border-b border-white/10 py-4 text-base font-medium text-white transition hover:text-ice"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`mailto:${company.email}`}
            onClick={closeMenu}
            className="btn-primary mt-4 w-full justify-center"
          >
            Email us
          </a>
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
