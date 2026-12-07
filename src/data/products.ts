import { MARKETPLACE_CONFIG } from "@/config/marketplace";

export interface ProductCollection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  itemCount: string;
}

export interface FeaturedProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  material: string;
  dimensions: string;
  image: string;
  marketplaceUrl: string;
  marketplaceLabel: string;
}

export const PRODUCT_COLLECTIONS: ProductCollection[] = [
  {
    id: "kitchen-dining",
    title: "Kitchen & Dining",
    subtitle: "Culinary Craft",
    description:
      "Hand-turned serving trays, traditional spice boxes, and heirloom dining pieces finished with food-safe natural oils.",
    image: "/images/kitchen.jpg",
    itemCount: "Serving Trays · Spice Racks",
  },
  {
    id: "home-decor",
    title: "Home Décor",
    subtitle: "Architectural Calm",
    description:
      "Sculptural wall accents, carved key holders, and warm timber vessels shaped to anchor tranquil modern interiors.",
    image: "/images/decor.jpg",
    itemCount: "Key Holders · Wall Accents",
  },
  {
    id: "wooden-organizers",
    title: "Wooden Organizers",
    subtitle: "Ordered Living",
    description:
      "Precision-milled modular trays, valet boxes, and compartmentalized desk caddies that bring quiet order to daily essentials.",
    image: "/images/organizers.jpg",
    itemCount: "Desk Caddies · Valet Trays",
  },
  {
    id: "lifestyle-accessories",
    title: "Lifestyle Accessories",
    subtitle: "Tactile Utility",
    description:
      "Ergonomic mobile stands, elevated laptop risers, and everyday timber companions designed for modern workspaces.",
    image: "/images/lifestyle.jpg",
    itemCount: "Mobile Stands · Laptop Risers",
  },
  {
    id: "handcrafted-gifts",
    title: "Handcrafted Gifts",
    subtitle: "Timeless Keepsakes",
    description:
      "Thoughtfully boxed wooden keepsakes and heirloom gift sets crafted to mark housewarmings, milestones, and celebrations.",
    image: "/images/gifts.jpg",
    itemCount: "Curated Sets · Heirloom Pieces",
  },
];

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: "serving-tray",
    name: "Kaveri Fluted Serving Tray",
    category: "Kitchen & Dining",
    description:
      "Generously proportioned serving tray with chamfered architectural edges and recessed brass-toned finger grips for effortless hosting.",
    material: "Seasoned Indian Teakwood · Natural Beeswax Finish",
    dimensions: "42 × 28 × 4 cm",
    image: "/images/kitchen.jpg",
    marketplaceUrl: MARKETPLACE_CONFIG.amazon.url,
    marketplaceLabel: "View on Marketplace",
  },
  {
    id: "spice-rack",
    name: "Chettinad Modular Spice Rack",
    category: "Kitchen & Dining",
    description:
      "Inspired by traditional South Indian masala boxes, reimagined as a clean two-tier counter rack with mortise-and-tenon joinery.",
    material: "Solid Rosewood (Sheesham) · Food-Safe Matte Oil",
    dimensions: "34 × 14 × 24 cm",
    image: "/images/spice.jpg",
    marketplaceUrl: MARKETPLACE_CONFIG.flipkart.url,
    marketplaceLabel: "View on Marketplace",
  },
  {
    id: "mobile-stand",
    name: "Sthambha Acoustic Mobile Stand",
    category: "Lifestyle Accessories",
    description:
      "Minimalist angled dock carved from a single solid timber block with a concealed cable channel and balanced viewing geometry.",
    material: "Dark Walnut-Toned Acacia · Hand-Rubbed Oil",
    dimensions: "11 × 9 × 8.5 cm",
    image: "/images/mobile.jpg",
    marketplaceUrl: MARKETPLACE_CONFIG.amazon.url,
    marketplaceLabel: "View on Marketplace",
  },
  {
    id: "key-holder",
    name: "Thinnai Wall Key & Mail Holder",
    category: "Home Décor",
    description:
      "Architectural entryway ledge featuring fluted wood paneling, solid brass pegs, and a top shelf for everyday pocket essentials.",
    material: "Solid Teakwood · Brushed Brass Pegs",
    dimensions: "36 × 10 × 12 cm",
    image: "/images/decor.jpg",
    marketplaceUrl: MARKETPLACE_CONFIG.meesho.url,
    marketplaceLabel: "View on Marketplace",
  },
  {
    id: "desk-organizer",
    name: "Vannam Modular Desk Organizer",
    category: "Wooden Organizers",
    description:
      "Multi-bay desk & vanity organizer crafted to house stationery, watches, eyewear, and daily tools in tactile harmony.",
    material: "Aged Acacia & Teak · Satin Wax Finish",
    dimensions: "28 × 18 × 5.5 cm",
    image: "/images/organizers.jpg",
    marketplaceUrl: MARKETPLACE_CONFIG.flipkart.url,
    marketplaceLabel: "View on Marketplace",
  },
];

export const CRAFTSMANSHIP_STEPS = [
  {
    step: "01",
    title: "Careful Timber Selection",
    description:
      "Every piece begins with seasoned hardwood planks selected for tight, expressive grain patterns, natural warmth, and structural stability.",
  },
  {
    step: "02",
    title: "Heritage Joinery & Shaping",
    description:
      "Guided by traditional Tamil architectural proportions, artisans cut clean chamfers, flutes, and interlocking joints built to endure daily use.",
  },
  {
    step: "03",
    title: "Multi-Stage Hand Sanding",
    description:
      "Each surface is progressively hand-sanded from coarse to ultra-fine grits until the wood feels velvety smooth to the touch.",
  },
  {
    step: "04",
    title: "Natural Oil Conditioning",
    description:
      "Finished with food-safe botanical oils and beeswax—never heavy plastic lacquers—allowing the wood to breathe and age with grace.",
  },
];
