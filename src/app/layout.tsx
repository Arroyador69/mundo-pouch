import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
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
  title: "Mundo Pouch | Official GREATEST B2B Partner",
  description:
    "Official B2B partner for GREATEST nicotine pouches. Browse the full catalog for wholesale and commercial conversations. Pricing available on request.",
  openGraph: {
    title: "Mundo Pouch | Official GREATEST B2B Partner",
    description:
      "Wholesale catalog for GREATEST nicotine pouches. No public pricing — contact us for commercial terms.",
    type: "website",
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
      </body>
    </html>
  );
}
