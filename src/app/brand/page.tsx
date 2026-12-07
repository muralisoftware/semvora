import React from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Tilt3DCard from "@/components/Tilt3DCard";

const LOGO_DELIVERABLES = [
  {
    title: "Primary Logo (Symbol + Wordmark)",
    description:
      "Vertical lockup combining the octagonal S-grain emblem, custom serif wordmark, and tagline.",
    file: "/brand/semvora-primary.svg",
    bg: "bg-ivory",
  },
  {
    title: "Standalone Emblem",
    description:
      "Independent geometric S monogram with concentric wood grain rings and Tamil architectural chamfer.",
    file: "/brand/semvora-emblem.svg",
    bg: "bg-ivory",
  },
  {
    title: "Horizontal Logo",
    description:
      "Wide navigation and packaging lockup on a clean transparent background.",
    file: "/brand/semvora-horizontal.svg",
    bg: "bg-ivory",
  },
  {
    title: "Black & White Logo",
    description:
      "Single-ink monochrome vector for laser engraving, wood branding irons, and invoices.",
    file: "/brand/semvora-mono-black.svg",
    bg: "bg-white",
  },
  {
    title: "Inverse White Logo",
    description:
      "Crisp white vector lockup for dark walnut packaging, apparel tags, and charcoal headers.",
    file: "/brand/semvora-mono-white.svg",
    bg: "bg-charcoal",
  },
  {
    title: "Favicon & App Icon",
    description:
      "High-contrast 64×64 vector icon engineered for browser tabs and mobile bookmarks.",
    file: "/favicon.svg",
    bg: "bg-sand",
  },
];

const COLOR_PALETTE = [
  { name: "Antique Gold", hex: "#C6A15B", role: "Accents, grain lines & architectural borders" },
  { name: "Deep Walnut", hex: "#382319", role: "Primary wordmark, buttons & rich timber tone" },
  { name: "Warm Ivory", hex: "#F4EFE5", role: "Editorial canvas & breathable whitespace" },
  { name: "Dark Charcoal", hex: "#211C18", role: "Typography, dark sections & contrast anchor" },
];

export default function BrandIdentityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-walnut hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.26em] text-gold font-semibold block mb-3">
              Visual Identity System
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium text-walnut mb-5">
              SEMVORA Brand &amp; Logo Kit
            </h1>
            <p className="text-base text-charcoal/75 leading-relaxed">
              Built around an original abstract <strong>S</strong> emblem inspired
              by concentric wood growth rings and traditional Tamil geometric
              chamfers. Every asset below is a crisp, transparent-background SVG
              vector file ready for web, print, and wood engraving.
            </p>
          </div>

          {/* Color Palette */}
          <div className="mb-20">
            <h2 className="font-serif text-2xl font-medium text-walnut mb-6">
              Official Brand Palette
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COLOR_PALETTE.map((c) => (
                <div
                  key={c.hex}
                  className="rounded-2xl overflow-hidden border hairline-border bg-white/60"
                >
                  <div
                    className="h-24 w-full"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif text-lg font-medium text-walnut">
                        {c.name}
                      </span>
                      <span className="font-mono text-xs text-charcoal/70">
                        {c.hex}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal/65">{c.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logo Deliverables */}
          <div>
            <h2 className="font-serif text-2xl font-medium text-walnut mb-6">
              Vector SVG Deliverables
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {LOGO_DELIVERABLES.map((item) => (
                <Tilt3DCard key={item.file} intensity={8} className="h-full">
                  <div className="h-full rounded-2xl border hairline-border overflow-hidden bg-white/70 shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between">
                    <div
                      className={`${item.bg} h-52 flex items-center justify-center p-8 border-b hairline-border`}
                    >
                      <img
                        src={item.file}
                        alt={item.title}
                        className="max-h-36 w-auto object-contain [transform:translateZ(24px)]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-xl font-medium text-walnut mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-charcoal/70 leading-relaxed mb-5">
                          {item.description}
                        </p>
                      </div>
                      <a
                        href={item.file}
                        download
                        className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-walnut text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-charcoal transition-colors"
                      >
                        <Download size={14} />
                        <span>Download SVG</span>
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
