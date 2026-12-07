"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Hammer,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FadeInSection } from "@/components/MotionPrimitives";
import { SemvoraEmblem } from "@/components/SemvoraLogo";
import Tilt3DCard from "@/components/Tilt3DCard";
import HeroWood3D from "@/components/HeroWood3D";
import {
  PRODUCT_COLLECTIONS,
  FEATURED_PRODUCTS,
  CRAFTSMANSHIP_STEPS,
} from "@/data/products";
import { MARKETPLACE_CONFIG } from "@/config/marketplace";

const WHY_SEMVORA = [
  {
    icon: Compass,
    title: "Thoughtful Design",
    description:
      "Every curve, chamfer, and proportion is resolved to feel calm in the hand and balanced in modern living spaces.",
  },
  {
    icon: Hammer,
    title: "Quality Craftsmanship",
    description:
      "Built using time-tested joinery and careful hand-finishing rather than rushed mass-assembly shortcuts.",
  },
  {
    icon: Layers,
    title: "Natural Materials",
    description:
      "Crafted from solid seasoned hardwoods—celebrating authentic wood grain, weight, and tactile warmth without synthetic veneers.",
  },
  {
    icon: ShieldCheck,
    title: "Functional Products",
    description:
      "Designed for daily rituals—from morning spice preparation and hosting guests to organizing your desk with ease.",
  },
  {
    icon: Sparkles,
    title: "Timeless Aesthetics",
    description:
      "Restrained forms that outlast seasonal trends, acquiring richer character and patina over years of use.",
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.75], [1, 0.25]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />

      <main className="flex-1">
        {/* ================================================================
            SECTION 1 — CINEMATIC FULL-SCREEN HERO
           ================================================================ */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-end pb-20 sm:pb-28 pt-32 overflow-hidden bg-charcoal text-ivory"
        >
          {/* Parallax Hero Backdrop */}
          <motion.div
            style={{ y: heroImageY }}
            className="absolute inset-0 z-0"
          >
            <img
              src="/images/hero-wood.jpg"
              alt="Handcrafted SEMVORA wooden lifestyle objects in warm architectural light"
              className="w-full h-full object-cover scale-105 opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/30 to-transparent" />
          </motion.div>

          <motion.div
            style={{ opacity: heroTextOpacity }}
            className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="inline-flex items-center gap-3 mb-6"
                >
                  <span className="h-[1px] w-8 bg-gold" />
                  <span className="text-xs uppercase tracking-[0.28em] text-gold font-medium">
                    SEMVORA · Excellence Rooted in Heritage
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.05] text-ivory mb-6"
                >
                  Nature, Shaped into{" "}
                  <span className="italic text-gold font-normal">
                    Timeless Living.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-base sm:text-lg text-ivory/80 leading-relaxed max-w-xl mb-10 font-light"
                >
                  Discover the beauty of natural wood through thoughtfully crafted
                  products inspired by heritage and designed for modern living.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <Link
                    href="#collections"
                    className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gold text-charcoal text-xs uppercase tracking-[0.2em] font-semibold hover:bg-ivory transition-colors duration-300 shadow-lg"
                  >
                    <span>Explore Our Collection</span>
                    <ArrowRight size={15} />
                  </Link>

                  <Link
                    href="#heritage"
                    className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-ivory/35 bg-ivory/5 backdrop-blur-sm text-ivory text-xs uppercase tracking-[0.2em] font-medium hover:bg-ivory/15 transition-colors duration-300"
                  >
                    <span>Discover Our Story</span>
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="lg:col-span-5"
              >
                <HeroWood3D />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* ================================================================
            SECTION 2 — BRAND INTRODUCTION
           ================================================================ */}
        <section id="about" className="py-24 lg:py-32 bg-ivory border-b hairline-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <FadeInSection className="lg:col-span-5">
                <div className="flex items-center gap-4 mb-6">
                  <SemvoraEmblem className="w-12 h-12" />
                  <span className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
                    The Philosophy
                  </span>
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl font-medium text-walnut leading-[1.12]">
                  Rooted in Heritage.{" "}
                  <span className="block italic font-normal text-bark">
                    Made for Generations.
                  </span>
                </h2>
              </FadeInSection>

              <FadeInSection delay={0.15} className="lg:col-span-7 space-y-6">
                <p className="text-base sm:text-lg text-charcoal/85 leading-relaxed">
                  In Tamil culture, timber has always been more than a material—it
                  is an enduring presence in the home, from carved courtyard
                  pillars to heirloom kitchen vessels passed across generations.
                  SEMVORA carries this quiet reverence forward into objects built
                  for contemporary living.
                </p>
                <p className="text-base text-charcoal/70 leading-relaxed">
                  We believe everyday utility deserves permanence. Rather than
                  disposable plastics or fleeting trends, we shape solid,
                  seasoned wood into serving trays, spice racks, desk organizers,
                  stands, and gifts—pieces defined by honest joinery, balanced
                  weight, and natural grain that grows richer with time.
                </p>
                <div className="pt-4 grid grid-cols-3 gap-6 border-t hairline-border">
                  <div>
                    <span className="font-serif text-2xl sm:text-3xl text-walnut font-medium block">
                      Solid Timber
                    </span>
                    <span className="text-xs text-charcoal/60 uppercase tracking-wider">
                      Zero Veneers
                    </span>
                  </div>
                  <div>
                    <span className="font-serif text-2xl sm:text-3xl text-walnut font-medium block">
                      Hand-Finished
                    </span>
                    <span className="text-xs text-charcoal/60 uppercase tracking-wider">
                      Natural Oils
                    </span>
                  </div>
                  <div>
                    <span className="font-serif text-2xl sm:text-3xl text-walnut font-medium block">
                      Heirloom Form
                    </span>
                    <span className="text-xs text-charcoal/60 uppercase tracking-wider">
                      Tamil Heritage
                    </span>
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3 — PRODUCT COLLECTIONS
           ================================================================ */}
        <section id="collections" className="py-24 lg:py-32 bg-ivory">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="text-xs uppercase tracking-[0.26em] text-gold font-semibold block mb-3">
                  Curated Categories
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-medium text-walnut">
                  Product Collections
                </h2>
              </div>
              <p className="text-sm text-charcoal/70 max-w-md leading-relaxed">
                Five distinct expressions of wooden craft—thoughtfully designed
                for culinary spaces, tranquil interiors, organized workspaces, and
                meaningful gifting.
              </p>
            </FadeInSection>

            {/* Editorial Asymmetric Grid (2 Top + 3 Bottom) */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-7">
              {PRODUCT_COLLECTIONS.map((col, idx) => {
                const spanClass =
                  idx < 2 ? "md:col-span-3" : "md:col-span-2";
                const heightClass =
                  idx < 2 ? "aspect-[16/11]" : "aspect-[4/5]";

                return (
                  <FadeInSection
                    key={col.id}
                    delay={idx * 0.08}
                    className={`${spanClass} group`}
                  >
                    <Tilt3DCard intensity={8} className="h-full">
                      <a
                        href="#featured"
                        className="block h-full rounded-2xl overflow-hidden bg-sand/50 border hairline-border shadow-md transition-shadow duration-500 hover:shadow-2xl"
                      >
                        <div className={`relative ${heightClass} overflow-hidden bg-walnut`}>
                          <img
                            src={col.image}
                            alt={col.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/15 to-transparent" />
                          <div className="absolute top-4 left-4 [transform:translateZ(26px)]">
                            <span className="px-3 py-1 rounded-full bg-ivory/90 backdrop-blur-sm text-[10px] uppercase tracking-[0.2em] font-semibold text-walnut shadow-sm">
                              {col.subtitle}
                            </span>
                          </div>
                          <div className="absolute bottom-5 left-5 right-5 text-ivory [transform:translateZ(30px)]">
                            <span className="text-[11px] uppercase tracking-[0.2em] text-gold block mb-1">
                              {col.itemCount}
                            </span>
                            <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                              {col.title}
                            </h3>
                          </div>
                        </div>
                        <div className="p-6 bg-ivory">
                          <p className="text-sm text-charcoal/75 leading-relaxed mb-4">
                            {col.description}
                          </p>
                          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-walnut group-hover:text-gold transition-colors">
                            <span>View Pieces</span>
                            <ArrowRight
                              size={14}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </span>
                        </div>
                      </a>
                    </Tilt3DCard>
                  </FadeInSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4 — FEATURED PRODUCTS
           ================================================================ */}
        <section
          id="featured"
          className="py-24 lg:py-32 bg-sand/40 border-y hairline-border"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeInSection className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[0.26em] text-gold font-semibold block mb-3">
                Signature Objects
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-walnut mb-4">
                Featured Craftsmanship
              </h2>
              <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed">
                Explore our signature wooden trays, spice racks, mobile stands,
                key holders, and modular organizers—available across India’s
                trusted marketplaces.
              </p>
            </FadeInSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURED_PRODUCTS.map((product, idx) => (
                <FadeInSection
                  key={product.id}
                  delay={idx * 0.06}
                  className="h-full"
                >
                  <Tilt3DCard intensity={9} className="h-full">
                    <div className="h-full bg-ivory rounded-2xl border hairline-border overflow-hidden flex flex-col justify-between group shadow-md hover:shadow-2xl transition-all duration-500">
                      <div>
                        <div className="relative aspect-[4/3] overflow-hidden bg-walnut">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute top-4 left-4 [transform:translateZ(24px)]">
                            <span className="px-3 py-1 rounded-full bg-charcoal/80 backdrop-blur-sm text-[10px] uppercase tracking-[0.18em] text-ivory shadow-md">
                              {product.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-7">
                          <h3 className="font-serif text-2xl font-medium text-walnut mb-2">
                            {product.name}
                          </h3>
                          <p className="text-sm text-charcoal/75 leading-relaxed mb-5">
                            {product.description}
                          </p>

                          <div className="pt-4 border-t hairline-border space-y-1.5 text-xs">
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-charcoal/50 uppercase tracking-wider">
                                Material
                              </span>
                              <span className="text-walnut font-medium text-right">
                                {product.material}
                              </span>
                            </div>
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-charcoal/50 uppercase tracking-wider">
                                Dimensions
                              </span>
                              <span className="text-charcoal/80 font-medium">
                                {product.dimensions}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-7 pb-7">
                        <a
                          href={product.marketplaceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3.5 px-5 rounded-full bg-walnut text-ivory text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 hover:bg-charcoal transition-colors duration-300 shadow-sm"
                        >
                          <span>{product.marketplaceLabel}</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </Tilt3DCard>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5 — CRAFTSMANSHIP ("Every Grain Tells a Story.")
           ================================================================ */}
        <section
          id="craftsmanship"
          className="py-24 lg:py-32 bg-walnut text-ivory overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <FadeInSection className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] border border-gold/25 shadow-2xl">
                  <img
                    src="/images/craft.jpg"
                    alt="Artisan woodworker shaping natural timber grain in the workshop"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[11px] uppercase tracking-[0.25em] text-gold block mb-1">
                      Artisan Process
                    </span>
                    <p className="font-serif text-xl text-ivory italic">
                      “No two grain patterns are ever repeated—each piece carries
                      the quiet signature of the tree it came from.”
                    </p>
                  </div>
                </div>
              </FadeInSection>

              <div className="lg:col-span-6 space-y-10">
                <FadeInSection>
                  <span className="text-xs uppercase tracking-[0.26em] text-gold font-semibold block mb-3">
                    From Timber to Table
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl font-medium text-ivory leading-[1.12] mb-4">
                    Every Grain Tells a Story.
                  </h2>
                  <p className="text-base text-ivory/75 leading-relaxed">
                    Great woodworking cannot be hurried. Our workshop follows a
                    disciplined four-stage process that honours the natural
                    movement, density, and character of solid wood.
                  </p>
                </FadeInSection>

                <div className="space-y-6">
                  {CRAFTSMANSHIP_STEPS.map((item, idx) => (
                    <FadeInSection
                      key={item.step}
                      delay={idx * 0.08}
                      className="flex items-start gap-5 pb-6 border-b border-ivory/10 last:border-b-0 last:pb-0"
                    >
                      <span className="font-serif text-2xl text-gold font-medium shrink-0 pt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-medium text-ivory mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-ivory/70 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </FadeInSection>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6 — WHY SEMVORA?
           ================================================================ */}
        <section className="py-24 lg:py-32 bg-ivory border-b hairline-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeInSection className="max-w-2xl mb-16">
              <span className="text-xs uppercase tracking-[0.26em] text-gold font-semibold block mb-3">
                The SEMVORA Standard
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-walnut mb-4">
                Why SEMVORA?
              </h2>
              <p className="text-base text-charcoal/70 leading-relaxed">
                Five principles guide every sketch, joint, and finish that leaves
                our workshop.
              </p>
            </FadeInSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {WHY_SEMVORA.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <FadeInSection
                    key={pillar.title}
                    delay={idx * 0.07}
                    className="h-full"
                  >
                    <Tilt3DCard intensity={7} className="h-full">
                      <div className="h-full p-7 rounded-2xl bg-sand/40 border hairline-border flex flex-col justify-between shadow-sm hover:shadow-xl hover:bg-sand/65 transition-all duration-300">
                        <div>
                          <div className="w-11 h-11 rounded-full bg-walnut text-gold flex items-center justify-center mb-6 shadow-md [transform:translateZ(20px)]">
                            <Icon size={20} strokeWidth={1.7} />
                          </div>
                          <h3 className="font-serif text-xl font-medium text-walnut mb-3">
                            {pillar.title}
                          </h3>
                          <p className="text-sm text-charcoal/75 leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </FadeInSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7 — BRAND STORY (TAMIL HERITAGE & CRAFTSMANSHIP)
           ================================================================ */}
        <section id="heritage" className="py-24 lg:py-32 bg-ivory">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
                <FadeInSection>
                  <span className="text-xs uppercase tracking-[0.26em] text-gold font-semibold block mb-3">
                    Our Heritage
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl font-medium text-walnut leading-[1.12] mb-6">
                    Inspired by Tamil Architecture &amp; Timeless Craft.
                  </h2>
                </FadeInSection>

                <FadeInSection delay={0.1} className="space-y-5 text-base text-charcoal/80 leading-relaxed">
                  <p>
                    Across the historic homes of Tamil Nadu—from the carved
                    teakwood courtyards of Chettinad to the quiet geometry of
                    traditional doorways and <em>thinnai</em> verandahs—wood has
                    always been shaped with mathematical harmony and deep respect
                    for proportion.
                  </p>
                  <p>
                    SEMVORA draws from this rich architectural lineage while
                    stripping away unnecessary ornament. The result is a modern
                    design language: crisp fluted surfaces, chamfered profiles,
                    and tactile timber objects that belong equally in a sunlit
                    Chennai apartment, a minimalist studio, or a warm family
                    dining room.
                  </p>
                  <p className="font-serif italic text-xl text-walnut pt-2">
                    “Excellence rooted in heritage—crafted for how we live today.”
                  </p>
                </FadeInSection>
              </div>

              <FadeInSection delay={0.15} className="lg:col-span-6 order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border hairline-border shadow-lg">
                  <img
                    src="/images/heritage.jpg"
                    alt="Warm architectural wooden interior inspired by Tamil heritage and modern minimalism"
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 8 — MARKETPLACE SHOPPING ("Shop SEMVORA.")
           ================================================================ */}
        <section
          id="shop"
          className="py-24 lg:py-28 bg-charcoal text-ivory border-t border-gold/20"
        >
          <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
            <FadeInSection>
              <div className="flex justify-center mb-6">
                <SemvoraEmblem tone="light" className="w-12 h-12" />
              </div>
              <span className="text-xs uppercase tracking-[0.28em] text-gold font-semibold block mb-3">
                Official Online Marketplaces
              </span>
              <h2 className="font-serif text-4xl sm:text-6xl font-medium text-ivory mb-5">
                Shop SEMVORA.
              </h2>
              <p className="text-base text-ivory/75 max-w-xl mx-auto leading-relaxed mb-12">
                Bring handcrafted wooden warmth into your home or gift a piece
                made to last. Browse our official storefronts on India’s leading
                marketplaces.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={MARKETPLACE_CONFIG.amazon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gold text-charcoal text-xs uppercase tracking-[0.2em] font-semibold hover:bg-ivory transition-colors duration-300"
                >
                  <span>{MARKETPLACE_CONFIG.amazon.label}</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={MARKETPLACE_CONFIG.flipkart.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-ivory/35 bg-ivory/5 text-ivory text-xs uppercase tracking-[0.2em] font-medium hover:bg-ivory hover:text-charcoal transition-colors duration-300"
                >
                  <span>{MARKETPLACE_CONFIG.flipkart.label}</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={MARKETPLACE_CONFIG.meesho.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-ivory/35 bg-ivory/5 text-ivory text-xs uppercase tracking-[0.2em] font-medium hover:bg-ivory hover:text-charcoal transition-colors duration-300"
                >
                  <span>{MARKETPLACE_CONFIG.meesho.label}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </FadeInSection>
          </div>
        </section>
      </main>

      {/* ================================================================
          SECTION 9 — FOOTER
         ================================================================ */}
      <Footer />
    </div>
  );
}
