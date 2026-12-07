import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SEMVORA — Excellence Rooted in Heritage | Handcrafted Wooden Lifestyle",
  description:
    "SEMVORA is a modern wooden lifestyle brand inspired by Tamil heritage, traditional craftsmanship, and timeless design. Discover handcrafted wooden trays, spice racks, organizers, mobile stands, and décor.",
  keywords: [
    "SEMVORA",
    "wooden lifestyle brand",
    "handcrafted wooden trays",
    "wooden spice rack",
    "wooden mobile stand",
    "wooden home decor",
    "Tamil heritage woodwork",
    "wooden organizers",
  ],
  openGraph: {
    title: "SEMVORA — Excellence Rooted in Heritage",
    description:
      "Nature, shaped into timeless living. Handcrafted wooden kitchenware, home décor, organizers, and gifts.",
    type: "website",
    locale: "en_IN",
    siteName: "SEMVORA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-ivory text-charcoal selection:bg-gold selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
