# Code Style and Conventions

## File Naming
- Components: `kebab-case.tsx` (e.g., `product-card.tsx`, `hero-carousel.tsx`)
- Directories: `kebab-case` (e.g., `components/home/`, `components/ui/`)

## Component Structure
- Function components with named exports: `export function ComponentName() {}`
- Use `"use client"` directive for client components
- Interface props defined above component: `interface ComponentNameProps {}`

## TypeScript
- Strict mode enabled
- Type imports from `@/types` for domain models: `import type { Product } from "@/types"`
- Interface over type for object shapes
- Explicit return types optional (inferred)

## Imports Order
1. React/Next.js imports
2. Third-party libraries (next-intl, framer-motion)
3. Types (`import type { ... }`)
4. Utilities (`@/lib/utils`)
5. Components (UI components first, then feature components)
6. Data imports
7. Icons (from @hugeicons)

## Styling
- Use `cn()` utility for conditional class merging: `cn("base-class", condition && "conditional-class")`
- CSS custom properties for colors: `var(--brand-600)`, `var(--neutral-200)`
- Tailwind CSS classes for layout and spacing
- Custom animations defined in `globals.css`

## Component Patterns
- shadcn/ui components in `components/ui/`
- Feature components organized by domain (`home/`, `products/`, `layout/`, `shared/`)
- Use Hugeicons with HugeiconsIcon wrapper: `<HugeiconsIcon icon={IconName} className="..." />`

## Internationalization
- Use `useTranslations` hook from next-intl
- Translation keys in `messages/` directory
- Locale-based routing with `[locale]` dynamic segment

## Path Aliases
- `@/*` maps to root directory
- Common imports: `@/components`, `@/types`, `@/lib`, `@/data`
