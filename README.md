# SEMVORA — Wooden Lifestyle Brand Website

**Tagline:** *Excellence Rooted in Heritage.*

A modern, editorial, 3D-interactive web application for **SEMVORA**, a wooden lifestyle brand inspired by Tamil architectural heritage, traditional craftsmanship, and timeless design.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS (`#C6A15B` Antique Gold, `#382319` Deep Walnut, `#F4EFE5` Warm Ivory, `#211C18` Dark Charcoal)
- **3D & Motion:** Three.js (interactive 3D carved wood **S**, organic 3D wood tree with carved leaves, and 3 rolling gold rings) + Framer Motion
- **Icons:** Lucide React

---

## Getting Started (How to Run)

### 1. Prerequisites
- **Node.js** `18.18+` (recommended `v20+` or `v22+`)
- **npm** `9+`

### 2. Install Dependencies
```bash
git clone https://github.com/muralisoftware/semvora.git
cd semvora
npm install
```

### 3. Run in Development Mode
```bash
npm run dev
```
Open **`http://localhost:3001`** in your browser.

### 4. Build & Run in Production
```bash
npm run build
npm run start
```
The production server starts on **`http://localhost:3001`**.

---

## Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Main editorial homepage (Hero 3D scene, Brand Intro, Collections, Featured Products, Craftsmanship, Why SEMVORA, Tamil Heritage Story, Marketplace Links, Footer) |
| `/brand` | Interactive Brand Identity & Vector SVG Logo Kit with downloadable logo files |
| `/privacy-policy` | Privacy Policy |
| `/terms` | Terms and Conditions |

---

## How to Customize

### 1. Update Marketplace Links & Contact Details
Edit **`src/config/marketplace.ts`** to set your official Amazon, Flipkart, Meesho, Instagram, and email links:
```ts
export const MARKETPLACE_CONFIG = {
  amazon: { name: "Amazon", url: "https://www.amazon.in/...", label: "Shop on Amazon" },
  flipkart: { name: "Flipkart", url: "https://www.flipkart.com/...", label: "Shop on Flipkart" },
  meesho: { name: "Meesho", url: "https://www.meesho.com/...", label: "Shop on Meesho" },
};
```

### 2. Update Products & Collections
Edit **`src/data/products.ts`** to add, edit, or reorder product collections, featured products, dimensions, materials, and craftsmanship steps. Place product photos inside **`public/images/`**.

### 3. Brand Logos & Favicon
All transparent-background vector SVG logos are in **`public/brand/`**:
- `semvora-primary.svg` — Vertical symbol + serif wordmark + tagline
- `semvora-emblem.svg` — Standalone geometric **S** emblem
- `semvora-horizontal.svg` — Horizontal navigation lockup
- `semvora-mono-black.svg` — Single-ink black monochrome logo
- `semvora-mono-white.svg` — Inverse white logo for dark backgrounds
- `src/app/icon.svg` & `public/favicon.svg` — Browser favicon

### 4. 3D Hero Centerpiece
The interactive WebGL scene (carved 3D wood **S**, realistic 3D wood tree with carved wood leaves, gold inlays, and 3 rolling gold rings) is in **`src/components/HeroWood3D.tsx`**.

---

## Project Structure

```text
semvora/
├── public/
│   ├── brand/            # Vector SVG logos
│   ├── images/           # Local product & editorial photography
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── brand/        # Logo & Brand Kit page
│   │   ├── privacy-policy/
│   │   ├── terms/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   └── page.tsx      # Main 9-section landing page
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── HeroWood3D.tsx
│   │   ├── MotionPrimitives.tsx
│   │   ├── Navbar.tsx
│   │   ├── SemvoraLogo.tsx
│   │   └── Tilt3DCard.tsx
│   ├── config/
│   │   └── marketplace.ts
│   └── data/
│       └── products.ts
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Deployment

Deploy directly on **Vercel** (recommended for Next.js) or any Node.js hosting provider:
1. Push this repository to GitHub (`git push -u origin main`).
2. Import the repository in Vercel and click **Deploy** (Next.js is auto-detected).
