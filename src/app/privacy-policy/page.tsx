import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND_CONTACT } from "@/config/marketplace";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <div className="space-y-6 text-sm sm:text-base text-charcoal/80 leading-relaxed">
            <p>
              SEMVORA respects your privacy. This website serves as a brand
              showcase and product catalogue for our handcrafted wooden
              lifestyle collection.
            </p>
            <h2 className="font-serif text-2xl text-walnut pt-4">
              1. Information We Collect
            </h2>
            <p>
              We do not require account registration, login, or payment
              submission on this website. Purchases are fulfilled through our
              official marketplace storefronts on Amazon, Flipkart, and Meesho,
              which operate under their respective privacy policies.
            </p>
            <h2 className="font-serif text-2xl text-walnut pt-4">
              2. Direct Correspondence
            </h2>
            <p>
              If you contact us via email at{" "}
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="text-walnut underline underline-offset-4"
              >
                {BRAND_CONTACT.email}
              </a>
              , your contact details are used solely to respond to your inquiry.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
