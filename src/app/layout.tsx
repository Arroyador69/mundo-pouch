import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import { company } from "@/data/company";
import "./globals.css";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mundo-pouch.vercel.app"),
  title: `${company.brand} | ${company.legalName}`,
  description:
    "Official B2B partner for GREATEST nicotine pouches. Wholesale catalog for commercial conversations. Pricing, taxes, and landed costs on request.",
  openGraph: {
    title: `${company.brand} | Official GREATEST B2B Partner`,
    description:
      "Wholesale catalog for GREATEST nicotine pouches. No public pricing — contact us for commercial terms.",
    type: "website",
    url: "https://mundo-pouch.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
