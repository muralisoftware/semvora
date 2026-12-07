"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SemvoraLogo from "@/components/SemvoraLogo";

const NAV_LINKS = [
  { label: "Collections", href: "/#collections" },
  { label: "Featured", href: "/#featured" },
  { label: "Craftsmanship", href: "/#craftsmanship" },
  { label: "Heritage", href: "/#heritage" },
  { label: "Brand Kit", href: "/brand" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/92 backdrop-blur-md border-b border-walnut/10 py-3.5 shadow-sm"
          : "bg-gradient-to-b from-charcoal/70 via-charcoal/30 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        <Link href="/" aria-label="SEMVORA Home" className="focus:outline-none">
          <SemvoraLogo
            variant="horizontal"
            tone={scrolled ? "default" : "light"}
          />
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center gap-8 text-xs tracking-[0.18em] uppercase font-medium transition-colors ${
            scrolled ? "text-charcoal/85" : "text-ivory/90"
          }`}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-gold transition-colors duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Action */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/#shop"
            className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium px-5 py-2.5 rounded-full border transition-all duration-300 ${
              scrolled
                ? "border-walnut bg-walnut text-ivory hover:bg-charcoal"
                : "border-ivory/40 bg-ivory/10 text-ivory backdrop-blur-sm hover:bg-ivory hover:text-charcoal"
            }`}
          >
            <span>Shop SEMVORA</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`md:hidden p-2 rounded-full transition-colors ${
            scrolled ? "text-walnut" : "text-ivory"
          }`}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-ivory border-b border-walnut/15 px-6 py-8 shadow-xl"
          >
            <nav className="flex flex-col gap-5 text-sm uppercase tracking-[0.2em] font-medium text-charcoal">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1 border-b border-walnut/10 hover:text-gold transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#shop"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-walnut text-ivory text-xs tracking-[0.2em]"
              >
                <span>Shop SEMVORA</span>
                <ArrowUpRight size={14} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
