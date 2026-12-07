export interface MarketplaceConfig {
  amazon: {
    name: string;
    url: string;
    label: string;
  };
  flipkart: {
    name: string;
    url: string;
    label: string;
  };
  meesho: {
    name: string;
    url: string;
    label: string;
  };
}

/**
 * SEMVORA Marketplace Storefront Configuration
 * Replace these base storefront URLs with your official seller store links
 * when your SEMVORA marketplace storefronts go live.
 */
export const MARKETPLACE_CONFIG: MarketplaceConfig = {
  amazon: {
    name: "Amazon",
    url: "https://www.amazon.in/s?k=SEMVORA+wooden+craft",
    label: "Shop on Amazon",
  },
  flipkart: {
    name: "Flipkart",
    url: "https://www.flipkart.com/search?q=SEMVORA+wooden",
    label: "Shop on Flipkart",
  },
  meesho: {
    name: "Meesho",
    url: "https://www.meesho.com/search?q=SEMVORA",
    label: "Shop on Meesho",
  },
};

export const BRAND_CONTACT = {
  email: "care@semvora.com",
  instagram: "https://instagram.com/semvora.heritage",
  instagramHandle: "@semvora.heritage",
  location: "Coimbatore & Chennai, Tamil Nadu, India",
};
