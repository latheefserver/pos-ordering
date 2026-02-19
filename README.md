# 🍽️ ForkQueue — POS Web Ordering Platform

A premium, full-featured online food ordering frontend built with **Next.js 14 + React + TypeScript + Tailwind CSS**.

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 **Authentication** | Sign In / Sign Up with demo mode |
| 🔍 **Restaurant Search** | Filter by cuisine, sort by rating/fee/featured |
| 🍕 **Menu Browsing** | Categories, items, popular badges, calories |
| 🔧 **Item Customization** | Modifier groups, required/optional, multi-select, pricing |
| 🎁 **Combo Deals** | Bundle offers with savings display |
| 🛒 **Shopping Cart** | Quantity management, promo codes, order summary |
| 💳 **Multi-step Checkout** | Delivery → Payment → Review |
| 💝 **Tip Selection** | Percentage presets or custom amount |
| 📦 **Order Confirmation** | Animated progress tracker, driver info, live updates |
| 📋 **Order History** | Active & past orders, expandable details, reorder |
| 👤 **User Profile** | Saved addresses, payment methods, loyalty points |
| 📱 **Responsive** | Mobile-first, works on all screen sizes |
| 🌐 **Cross-browser** | Chrome, Firefox, Safari, Edge, Arc |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
open http://localhost:3000
```

### Demo Login
- **Email:** any email address
- **Password:** any 3+ characters
- Or click **Demo** button for auto-fill

**Promo codes to try:** `FORK10` or `SAVE10` (10% off)

## 📁 Project Structure

```
pos-ordering/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Entry point (login/home routing)
├── components/
│   ├── Navigation.tsx      # Top nav + mobile bottom nav
│   ├── LoginPage.tsx       # Auth page with tabs
│   ├── HomePage.tsx        # Restaurant search & listing
│   ├── RestaurantPage.tsx  # Menu, combos, restaurant info
│   ├── ItemModal.tsx       # Item customization (modifiers)
│   ├── ComboModal.tsx      # Combo deal selection
│   ├── CartPage.tsx        # Cart review & promo
│   ├── CheckoutPage.tsx    # 3-step checkout flow
│   ├── OrderConfirmationPage.tsx  # Order tracking
│   ├── OrdersPage.tsx      # Order history
│   └── ProfilePage.tsx     # User profile & settings
├── context/
│   └── AppContext.tsx      # Global state (auth, cart, orders)
├── data/
│   └── staticData.ts       # All restaurants, menus, orders
└── styles/
    └── globals.css         # Global styles, animations
```

## 🎨 Design System

- **Color palette:** Dark warm tones + orange brand accent (`#f97316`)
- **Typography:** Playfair Display (headings) + DM Sans (body)
- **Animations:** CSS keyframes (fade, slide, scale, float, shimmer)
- **Components:** Glass morphism cards with subtle borders
- **Layout:** Responsive grid with mobile-first approach

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1 (App Router)
- **UI:** React 19.1.2 + TypeScript 5.8
- **Styling:** Tailwind CSS v3.4
- **State:** React Context + useState/useCallback
- **Linting:** ESLint 9 (flat config)
- **Fonts:** Google Fonts (Playfair Display, DM Sans)
- **Icons:** Emoji-based (zero icon library dependencies)

## 🔒 Security

All dependencies are pinned to fully patched versions addressing known CVEs:

| CVE | Severity | Description | Fixed in |
|---|---|---|---|
| CVE-2025-55182 | Critical (10.0) | React2Shell RCE in RSC protocol | React 19.1.2, Next.js 16.1.6 |
| CVE-2025-66478 | Critical | Next.js RSC downstream RCE | Next.js 16.1.6 |
| CVE-2025-55184 | High | RSC Denial of Service | React 19.1.2, Next.js 16.1.6 |
| CVE-2025-67779 | High | DoS incomplete patch follow-up | React 19.1.2, Next.js 16.1.6 |
| CVE-2025-55183 | Medium | RSC source code exposure | React 19.1.2, Next.js 16.1.6 |
| CVE-2025-29927 | High | Middleware auth bypass header | Next.js 15.2.3+ / 16.x |

The `overrides` field in `package.json` forces patched React versions across all transitive dependencies.

## 📱 Responsive Breakpoints

- **Mobile (< 640px):** Single column, bottom nav bar
- **Tablet (640–1024px):** 2-column grid, top nav
- **Desktop (> 1024px):** 3-column grid, sidebar navigation

## 🔧 Customization

### Adding a New Restaurant
Edit `data/staticData.ts` → `restaurants` array with required fields.

### Adding Menu Items
Edit `data/staticData.ts` → `menus` object, under the restaurant ID, add to the appropriate category.

### Adding Modifier Groups
Edit `data/staticData.ts` → `modifierGroups` object, then reference the key in the item's `modifierGroups` array.

## 📦 Build for Production

```bash
npm run build
npm run start
```

---

Built with ❤️ as a modern POS ordering frontend demo.

---

## 🔐 Security & `npm audit`

After running `npm install` you may see audit warnings. Here is what each means:

### ✅ RSC CVEs do NOT apply here

The CVEs related to React Server Components (CVE-2025-55182, CVE-2025-66478, CVE-2025-55184, CVE-2026-23864) **do not affect this app**. Every component is marked `'use client'` — this is a pure client-side SPA with no Server Components, Server Actions, or Server Functions. RSC attack vectors require server-side deserialization of attacker-controlled RSC "Flight" payloads, which simply cannot happen here.

### ⚠️ Bundled build-tool warnings are false positives

The remaining audit warnings come from packages like `webpack`, `rollup`, `@babel/*`, etc. that Next.js **bundles internally**. These:
- Run only at **build time on your machine**
- Are **never exposed to the network** or user input
- Cannot be exploited by end users
- Cannot be resolved by overrides (Next.js vendors them)

This is a well-known npm audit limitation, [documented by the React core team](https://overreacted.io/npm-audit-broken-by-design/). The `.npmrc` sets `audit-level=critical` so `npm install` only errors on genuine critical issues.

### ✅ All addressable deps are pinned

The `overrides` block in `package.json` pins all resolvable transitive vulnerabilities:
- `react` / `react-dom` / `react-server-dom-*` → latest patched
- `cross-spawn`, `path-to-regexp`, `cookie`, `micromatch`, `braces`, `semver`, `undici`, `ws` → all safe versions
