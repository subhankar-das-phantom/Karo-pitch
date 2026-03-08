# 🚀 Karo Pitch

**Pitch Your Startup to India's Top Investors**

Karo Pitch is a modern startup pitching platform by [KaroStartup](https://karostartup.com) — connecting early-stage founders from across India (especially Tier-2 & Tier-3 cities) with curated investors, funding opportunities, and mentorship.

---

## ✨ Features

- **Hero Section** — Animated geometric shapes with glassmorphism (powered by Framer Motion)
- **How It Works** — 4-step visual guide from application to funding
- **Who Can Apply** — Category cards for D2C, SaaS, MSME, AgriTech, Manufacturing & Bharat-focused startups
- **Investor Network** — Showcase of top-tier VCs and angel investors
- **Featured Startups** — 3D scroll animation displaying startup cards
- **Final CTA** — Conversion-focused call-to-action with glowing accents
- **Fully Responsive** — Mobile-first design across all sections
- **Smooth Animations** — Fade-up, stagger, and scroll-triggered effects throughout

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) (App Router) | React framework with SSR/SSG |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | Component system & design tokens |
| [Framer Motion](https://www.framer.com/motion/) | Animations & scroll effects |
| [Lucide React](https://lucide.dev/) | Icon library |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/karo-pitch.git
cd karo-pitch

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind config + design tokens
│   ├── layout.tsx           # Root layout (Inter font, dark mode, SEO)
│   └── page.tsx             # Landing page (all sections)
├── components/
│   └── ui/
│       ├── button.tsx                      # shadcn button
│       ├── container-scroll-animation.tsx  # 3D scroll effect
│       └── shape-landing-hero.tsx          # Geometric hero animation
└── lib/
    └── utils.ts             # cn() utility (clsx + tailwind-merge)
```

---

## 🎨 Design

- **Color Palette** — Amber / Rose / Emerald accents on a deep dark background (`#030303`)
- **Typography** — Inter (Google Fonts) with bold gradient headings
- **Effects** — Glassmorphism cards, backdrop blur, subtle borders, floating shapes
- **Animations** — Scroll-triggered fade-ups, staggered reveals, 3D perspective transforms

---

## 📄 Landing Page Sections

1. **Navbar** — Sticky navigation with responsive mobile menu
2. **Hero** — Geometric animated shapes + headline + CTA buttons
3. **About Karo Pitch** — Two-column layout with image and floating stat card
4. **How It Works** — 4 step cards with icons and connector arrows
5. **Who Can Apply** — 6 category cards (D2C, Consumer, MSME, SaaS, Manufacturing, Bharat)
6. **Investors** — Grid of investor name cards
7. **Featured Startups** — 3D container scroll showcasing EcoCart, FarmAI, BuildMate
8. **About KaroStartup** — Stats and mission of the parent platform
9. **Final CTA** — "Ready to Pitch?" with glowing amber background
10. **Footer** — Quick links, social links, copyright

---

## 📜 License

MIT © [KaroStartup](https://karostartup.com)
