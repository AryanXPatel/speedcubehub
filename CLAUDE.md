# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

Next.js 16 e-commerce site for SpeedCubeHub, a UAE-based speedcube retailer. Uses App Router with React 19, Tailwind CSS 4, and headless Shopify.

### Project Structure

- **app/[locale]/** - App Router pages with i18n (en, ar)
- **components/** - React components by feature:
  - `ui/` - shadcn/ui components (base-nova style, hugeicons)
  - `home/` - Homepage sections
  - `products/` - Product cards and display
  - `cart/` - Shopping cart drawer
  - `layout/` - Header, footer, navigation
  - `shared/` - Reusable components
- **data/** - Static data (products, brands, categories, testimonials)
- **types/** - TypeScript interfaces (Product, Category, Brand, etc.)
- **lib/** - Utilities and business logic:
  - `utils.ts` - `cn()` for classnames
  - `constants.ts` - Design system colors
  - `shopify.ts` - Storefront API client
  - `shopify-customer.ts` - Customer account API
  - `product-service.ts` - Product filtering/sorting
  - `stores/` - Zustand state (cart, auth, wishlist)
  - `hooks/` - Custom React hooks
- **messages/** - Translation files (en.json, ar.json)

### Key Patterns

- shadcn/ui with base-nova style and hugeicons
- CSS variables for theming (oklch colors) in `app/globals.css`
- Type imports from `@/types` for domain models
- Path aliases: `@/*` maps to root directory
- Server Components by default; client components marked with "use client"

### Styling

Tailwind CSS 4 with:
- CSS custom properties (--primary, --secondary, etc.)
- Custom animations in globals.css (marquee, fade-in-up, pulse-badge)
- Dark mode via `.dark` class variant

### Internationalization

- **Locales**: English (en) and Arabic (ar with RTL)
- **Framework**: next-intl
- **Currency**: AED (en-AE, ar-AE locales)
- **Usage**: `useTranslations()` hook, messages in `messages/` folder

### State Management

Zustand stores in `lib/stores/`:
- `cart-store.ts` - Shopping cart with Shopify sync (cookies persist cart ID)
- `auth-store.ts` - User authentication state
- `wishlist-store.ts` - Product wishlist

### Shopify Integration

Headless Shopify setup:
- `lib/shopify.ts` - Storefront API: `createCart()`, `addToCart()`, `updateCartLines()`, `removeFromCart()`
- Products have `variantId` and `shopifyId` fields for cart operations
- Remote images allowed from `cdn.shopify.com` and `images.unsplash.com`

## Reference Directories

The `v1/` and `v2/` folders contain design mockup images for reference.
