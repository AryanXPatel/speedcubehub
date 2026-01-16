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

This is a Next.js 16 e-commerce homepage for SpeedCubeHub, a UAE-based speedcube retailer. Uses the App Router with React 19 and Tailwind CSS 4.

### Project Structure

- **app/** - Next.js App Router pages and layouts
- **components/** - React components organized by feature:
  - `ui/` - shadcn/ui base components (base-nova style with hugeicons)
  - `home/` - Homepage sections (hero, deals, testimonials, etc.)
  - `products/` - Product card and related components
  - `layout/` - Header, footer, navigation
  - `shared/` - Reusable components (ratings, timers, section headers)
- **data/** - Static data files (products, brands, categories, testimonials, site-data)
- **types/** - TypeScript interfaces for Product, Category, Brand, Testimonial, etc.
- **lib/** - Utilities (`cn` for classnames), formatting helpers, constants (colors, config)

### Key Patterns

- shadcn/ui with base-nova style and hugeicons icon library
- CSS variables for theming (oklch colors) defined in `app/globals.css`
- Type imports from `@/types` for all domain models
- Data fetching functions in `data/products.ts` (getHotDeals, getNewArrivals, etc.)
- Path aliases: `@/*` maps to root directory

### Styling

Uses Tailwind CSS 4 with:
- CSS custom properties for colors (--primary, --secondary, etc.)
- Custom animations defined in globals.css (marquee, fade-in-up, pulse-badge)
- Dark mode via `.dark` class variant

## Never
Never Give Attributioin to claude when commiting 

## Always Do these

Always Use Claude Opus Subagents only.
Invoke frontend design plugin whenever working with frontend.

