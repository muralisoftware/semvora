import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-walnut hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-walnut mb-6">
            Terms and Conditions
          </h1>
          <div className="space-y-6 text-sm sm:text-base text-charcoal/80 leading-relaxed">
            <p>
              Welcome to SEMVORA. By accessing this website, you agree to the
              following terms regarding our brand content and marketplace links.
            </p>
            <h2 className="font-serif text-2xl text-walnut pt-4">
              1. Natural Wood Variations
            </h2>
            <p>
              All SEMVORA products are crafted from natural solid wood. Subtle
              variations in grain pattern, knot placement, and warm tonal
              character are inherent qualities of authentic timber and make each
              piece unique.
            </p>
            <h2 className="font-serif text-2xl text-walnut pt-4">
              2. Marketplace Purchases
            </h2>
            <p>
              Orders, shipping, returns, and payments completed through Amazon,
              Flipkart, or Meesho are governed by the terms of service of the
              respective marketplace platform.
            </p>
            <h2 className="font-serif text-2xl text-walnut pt-4">
              3. Intellectual Property
            </h2>
            <p>
              The SEMVORA name, emblem, logo assets, photography, and editorial
              copy on this site belong to SEMVORA and may not be reproduced
              without permission.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
