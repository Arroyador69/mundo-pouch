import Link from "next/link";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <Header solid />
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
        <Link href="/" className="text-sm text-mist transition hover:text-frost">
          ← Back to home
        </Link>
        <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-frost md:text-5xl">
          {title}
        </h1>
        <div className="prose-legal mt-10 space-y-5 text-sm leading-relaxed text-mist md:text-base">
          {children}
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
