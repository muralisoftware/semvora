import React from "react";
import Link from "next/link";
import { Instagram, Mail, ArrowUpRight, MapPin } from "lucide-react";
import SemvoraLogo from "@/components/SemvoraLogo";
import { BRAND_CONTACT, MARKETPLACE_CONFIG } from "@/config/marketplace";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <SemvoraLogo variant="horizontal" tone="light" showTagline />
            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm pt-2">
              Handcrafted wooden lifestyle pieces inspired by Tamil architectural heritage, natural grain beauty, and enduring everyday utility.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-ivory/60">
              <MapPin size={14} className="text-gold shrink-0" />
              <span>{BRAND_CONTACT.location}</span>
            </div>
          </div>

          {/* About & Collections */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/#about" className="hover:text-gold transition-colors">
                  About SEMVORA
                </Link>
              </li>
              <li>
                <Link href="/#craftsmanship" className="hover:text-gold transition-colors">
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/#heritage" className="hover:text-gold transition-colors">
                  Tamil Heritage
                </Link>
              </li>
              <li>
                <Link href="/brand" className="hover:text-gold transition-colors">
                  Logo & Brand Kit
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Collections */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/#collections" className="hover:text-gold transition-colors">
                  Kitchen &amp; Dining
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-gold transition-colors">
                  Home Décor
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-gold transition-colors">
                  Wooden Organizers
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-gold transition-colors">
                  Lifestyle Accessories
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-gold transition-colors">
                  Handcrafted Gifts
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplaces & Connect */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">
              Shop &amp; Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <a
                  href={MARKETPLACE_CONFIG.amazon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
                >
                  <span>Amazon Storefront</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={MARKETPLACE_CONFIG.flipkart.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
                >
                  <span>Flipkart Storefront</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={MARKETPLACE_CONFIG.meesho.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
                >
                  <span>Meesho Storefront</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Mail size={14} className="text-gold" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Instagram size={14} className="text-gold" />
                  <span>{BRAND_CONTACT.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} SEMVORA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
