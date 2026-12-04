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
  metadataBase: new URL("https://www.mundopouch.eu"),
  title: `${company.brand} | ${company.legalName}`,
  description:
    "Official B2B partner for GREATEST nicotine pouches. Wholesale catalog for commercial conversations. Pricing, taxes, and landed costs on request.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: `${company.brand} | Official GREATEST B2B Partner`,
    description:
      "Wholesale catalog for GREATEST nicotine pouches. No public pricing — contact us for commercial terms.",
    type: "website",
    url: "https://www.mundopouch.eu",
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
