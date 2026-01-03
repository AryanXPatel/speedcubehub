# Codebase Structure

```
speedcubehub/
├── app/                      # Next.js App Router
│   ├── globals.css           # Global styles, CSS variables, animations
│   ├── favicon.ico
│   └── [locale]/             # Locale-based routing
│       ├── layout.tsx        # Root layout with providers
│       └── page.tsx          # Homepage
│
├── components/               # React components
│   ├── ui/                   # shadcn/ui base components (base-nova style)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── carousel.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   │
│   ├── home/                 # Homepage sections
│   │   ├── hero-carousel.tsx
│   │   ├── hot-deals-section.tsx
│   │   ├── new-arrivals-section.tsx
│   │   ├── best-sellers-section.tsx
│   │   ├── shop-by-category-section.tsx
│   │   ├── shop-by-skill-section.tsx
│   │   ├── testimonials-section.tsx
│   │   └── ...
│   │
│   ├── products/             # Product-related components
│   │   ├── product-card.tsx
│   │   ├── product-badge.tsx
│   │   ├── product-price.tsx
│   │   ├── product-rating.tsx
│   │   └── product-tags.tsx
│   │
│   ├── layout/               # Layout components
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── mobile-nav.tsx
│   │   └── announcement-bar.tsx
│   │
│   └── shared/               # Reusable shared components
│       ├── countdown-timer.tsx
│       ├── section-header.tsx
│       ├── star-rating.tsx
│       └── language-switcher.tsx
│
├── data/                     # Static data files
│   ├── products.ts           # Product data + helper functions
│   ├── categories.ts
│   ├── brands.ts
│   ├── testimonials.ts
│   ├── navigation.ts
│   └── site-data.ts
│
├── types/                    # TypeScript type definitions
│   └── index.ts              # All domain types (Product, Category, etc.)
│
├── lib/                      # Utilities
│   └── utils.ts              # cn() helper and other utilities
│
├── i18n/                     # Internationalization config
├── messages/                 # Translation files (en.json, ar.json)
├── middleware.ts             # Next.js middleware (locale detection)
│
├── public/                   # Static assets
├── v1/, v2/                  # Design mockup reference images
│
├── components.json           # shadcn/ui configuration
├── tsconfig.json             # TypeScript configuration
├── eslint.config.mjs         # ESLint configuration
├── next.config.ts            # Next.js configuration
└── package.json              # Dependencies and scripts
```

## Key Data Flow
- Types defined in `types/index.ts`
- Data fetched from `data/*.ts` files
- Components import types and data as needed
- Translations loaded via next-intl from `messages/`
