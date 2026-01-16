# Navy Color Scheme Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the current burgundy/white light theme with a dark navy blue color scheme throughout SpeedCubeHub.

**Architecture:** Update CSS variables in globals.css to use navy palette, remove dark mode toggle (single theme), and update component files that use hardcoded `bg-white` classes to use semantic CSS variables instead.

**Tech Stack:** Next.js 16, Tailwind CSS 4, CSS custom properties (oklch color space)

---

## Task 1: Update Core CSS Variables in globals.css

**Files:**
- Modify: `app/globals.css:78-232`

**Step 1: Replace :root color variables with navy palette**

Replace the entire `:root` block (lines 78-198) with:

```css
:root {
  /* ========== NAVY FOUNDATION ========== */
  --background: #071726;
  --foreground: #FFFFFF;

  /* ========== CARD & SURFACES ========== */
  --card: #0A2236;
  --card-foreground: #FFFFFF;
  --popover: #0A2236;
  --popover-foreground: #FFFFFF;

  /* ========== NAVY BRAND PALETTE ========== */
  --brand-50: #E8EEF4;
  --brand-100: #C5D4E4;
  --brand-200: #9DB8D1;
  --brand-300: #78A6D2;
  --brand-400: #4A7DB0;
  --brand-500: #1F5F99;
  --brand-600: #194E80;
  --brand-700: #0F3A5E;
  --brand-800: #0A2236;
  --brand-900: #071726;
  --brand-950: #040D16;

  /* Legacy alias for backward compatibility */
  --burgundy-50: var(--brand-50);
  --burgundy-100: var(--brand-100);
  --burgundy-200: var(--brand-200);
  --burgundy-300: var(--brand-300);
  --burgundy-400: var(--brand-400);
  --burgundy-500: var(--brand-500);
  --burgundy-600: var(--brand-600);
  --burgundy-700: var(--brand-700);
  --burgundy-800: var(--brand-800);
  --burgundy-900: var(--brand-900);
  --burgundy-950: var(--brand-950);

  /* ========== SEMANTIC COLORS ========== */
  --primary: #194E80;
  --primary-foreground: #FFFFFF;
  --secondary: transparent;
  --secondary-foreground: #FFFFFF;
  --muted: #0A2236;
  --muted-foreground: #78A6D2;
  --accent: #0A2236;
  --accent-foreground: #FFFFFF;
  --destructive: #F87171;

  /* ========== NEUTRAL PALETTE (Navy-based) ========== */
  --neutral-50: #E8EEF4;
  --neutral-100: #C5D4E4;
  --neutral-200: #9DB8D1;
  --neutral-300: #78A6D2;
  --neutral-400: #4A7DB0;
  --neutral-500: #1F5F99;
  --neutral-600: #194E80;
  --neutral-700: #0F3A5E;
  --neutral-800: #0A2236;
  --neutral-900: #071726;
  --neutral-950: #040D16;

  /* ========== BORDERS & INPUTS ========== */
  --border: #194E80;
  --input: #FFFFFF;
  --input-foreground: #071726;
  --ring: #78A6D2;

  /* ========== FUNCTIONAL COLORS (Contrast-adjusted) ========== */
  --gold: #FCD34D;
  --success: #34D399;
  --warning: #FBBF24;
  --info: #78A6D2;

  /* ========== CHARTS ========== */
  --chart-1: var(--brand-500);
  --chart-2: var(--brand-400);
  --chart-3: var(--brand-300);
  --chart-4: var(--brand-200);
  --chart-5: var(--brand-100);

  /* ========== RADIUS ========== */
  --radius: 0.625rem;

  /* ========== SIDEBAR ========== */
  --sidebar: #0A2236;
  --sidebar-foreground: #FFFFFF;
  --sidebar-primary: #194E80;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: #0F3A5E;
  --sidebar-accent-foreground: #FFFFFF;
  --sidebar-border: #194E80;
  --sidebar-ring: #78A6D2;

  /* ========== ANIMATION TIMING ========== */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);

  /* ========== ANIMATION DURATIONS ========== */
  --duration-instant: 50ms;
  --duration-fast: 100ms;
  --duration-normal: 150ms;
  --duration-moderate: 250ms;
  --duration-slow: 350ms;
  --duration-slower: 500ms;
  --duration-slowest: 700ms;

  /* ========== SHADOWS (Dark theme adapted) ========== */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.25);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.25);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.35), 0 4px 6px -2px rgba(0, 0, 0, 0.2);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.25);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  --shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.2);

  /* Card-specific shadow */
  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.25);
  --shadow-card-hover: 0 8px 24px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(25, 78, 128, 0.25);
}
```

**Step 2: Remove the .dark class block entirely**

Delete lines 200-232 (the entire `.dark { ... }` block).

**Step 3: Run build to verify CSS compiles**

Run: `npm run build`
Expected: Build succeeds without CSS errors

**Step 4: Commit**

```bash
git add app/globals.css
git commit -m "feat: replace color system with navy palette, remove dark mode"
```

---

## Task 2: Update CSS Utility Classes in globals.css

**Files:**
- Modify: `app/globals.css:355-375` (utilities)
- Modify: `app/globals.css:517-549` (interactive states)
- Modify: `app/globals.css:591-602` (section backgrounds)

**Step 1: Update text-gradient utility**

Find and replace the `.text-gradient` class:

```css
/* OLD */
.text-gradient {
  background: linear-gradient(135deg, var(--brand-500), var(--brand-700));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* NEW */
.text-gradient {
  background: linear-gradient(135deg, #78A6D2, #194E80);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

**Step 2: Update glass effects**

Find and replace the `.glass` and `.glass-dark` classes:

```css
/* OLD */
.glass {
  background: oklch(1 0 0 / 85%);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
}

.glass-dark {
  background: oklch(0.12 0.02 250 / 85%);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
}

/* NEW */
.glass {
  background: rgba(7, 23, 38, 0.85);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
}

.glass-dark {
  background: rgba(4, 13, 22, 0.90);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
}
```

**Step 3: Update btn-primary hover shadow**

Find and replace in `.btn-primary:hover`:

```css
/* OLD */
.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px oklch(0.45 0.13 350 / 25%);
}

/* NEW */
.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(25, 78, 128, 0.4);
}
```

**Step 4: Update section backgrounds**

Find and replace section background utilities:

```css
/* OLD */
.bg-section-white {
  background: oklch(1 0 0);
}

.bg-section-subtle {
  background: oklch(0.99 0.002 250);
}

.bg-section-muted {
  background: oklch(0.97 0.003 250);
}

/* NEW */
.bg-section-white {
  background: #071726;
}

.bg-section-subtle {
  background: #0A2236;
}

.bg-section-muted {
  background: #0F3A5E;
}
```

**Step 5: Update selection styling**

Find and replace `::selection`:

```css
/* OLD */
::selection {
  background: oklch(0.52 0.14 350 / 15%);
  color: var(--foreground);
}

/* NEW */
::selection {
  background: rgba(25, 78, 128, 0.4);
  color: #FFFFFF;
}
```

**Step 6: Update scrollbar styling**

Find and replace scrollbar styles:

```css
/* OLD */
::-webkit-scrollbar-thumb {
  background: var(--neutral-300);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--neutral-400);
}

/* NEW */
::-webkit-scrollbar-thumb {
  background: #194E80;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #1F5F99;
}
```

**Step 7: Update heading colors in base layer**

Find and replace heading color rule:

```css
/* OLD */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display), var(--font-body), system-ui, sans-serif;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: var(--neutral-900);
}

.dark h1, .dark h2, .dark h3, .dark h4, .dark h5, .dark h6 {
  color: oklch(0.98 0 0);
}

/* NEW */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display), var(--font-body), system-ui, sans-serif;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: #FFFFFF;
}
```

(Remove the `.dark h1, ...` block entirely)

**Step 8: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 9: Commit**

```bash
git add app/globals.css
git commit -m "feat: update utility classes for navy theme"
```

---

## Task 3: Update Layout Components (Header)

**Files:**
- Modify: `components/layout/header.tsx`

**Step 1: Replace bg-white with bg-card**

Find all instances of `bg-white` and replace with `bg-card`:
- Line 101: `bg-white/80` → `bg-card/95`
- Line 160: `bg-white` → `bg-card`
- Line 230: `bg-white` → `bg-card`

**Step 2: Remove dark: prefixes and simplify**

Since we're dark-only, remove `dark:` variants and use the dark values directly:
- `dark:hover:text-white` → `hover:text-white`
- `dark:hover:bg-white/10` → `hover:bg-primary/20`
- `dark:bg-white/10` → `bg-primary/20`
- `dark:border-white/20` → `border-primary/30`

**Step 3: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 4: Commit**

```bash
git add components/layout/header.tsx
git commit -m "feat: update header for navy theme"
```

---

## Task 4: Update Layout Components (Footer)

**Files:**
- Modify: `components/layout/footer.tsx`

**Step 1: Keep footer dark styling**

The footer already uses dark styling (`bg-brand-950`, `text-white`). Verify it works with new palette. The WhatsApp green (`#25D366`) should be kept as-is - it's a brand color.

**Step 2: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 3: Commit (if changes made)**

```bash
git add components/layout/footer.tsx
git commit -m "feat: verify footer with navy theme"
```

---

## Task 5: Update Layout Components (Mobile Nav)

**Files:**
- Modify: `components/layout/mobile-nav.tsx`

**Step 1: Replace bg-white with bg-card**

- Line 80: `bg-white` → `bg-card`

**Step 2: Remove dark: prefixes**

- `dark:border-white/10` → `border-primary/20`
- `dark:text-white` → keep as `text-white` (remove dark: prefix)
- `dark:hover:text-white` → `hover:text-white`
- `dark:hover:bg-white/10` → `hover:bg-primary/20`

**Step 3: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 4: Commit**

```bash
git add components/layout/mobile-nav.tsx
git commit -m "feat: update mobile nav for navy theme"
```

---

## Task 6: Update Home Page Sections

**Files:**
- Modify: `components/home/hero-carousel.tsx`
- Modify: `components/home/new-arrivals-section.tsx`
- Modify: `components/home/newsletter-section.tsx`
- Modify: `components/home/shop-by-category-section.tsx`
- Modify: `components/home/testimonials-section.tsx`
- Modify: `components/home/stats-section.tsx`
- Modify: `components/home/why-gan-section.tsx`
- Modify: `components/home/wholesale-section.tsx`
- Modify: `components/home/flagship-zone-section.tsx`
- Modify: `components/home/instagram-feed-section.tsx`
- Modify: `components/home/featured-product-section.tsx`
- Modify: `components/home/hot-deals-section.tsx`

**Step 1: Replace bg-white in cards/containers**

For each file, replace `bg-white` with `bg-card`:
- hero-carousel.tsx: Line 112, 257, 282
- new-arrivals-section.tsx: Line 26
- newsletter-section.tsx: Line 65
- shop-by-category-section.tsx: Line 60
- testimonials-section.tsx: Line 45, 88
- stats-section.tsx: Line 56 (`hover:bg-white` → `hover:bg-card`), Line 62
- why-gan-section.tsx: Line 49, 77
- wholesale-section.tsx: Line 19

**Step 2: Update gradient backgrounds**

In hero-carousel.tsx, update gradients:
- Line 114: `from-[var(--neutral-50)]`, `via-white` → `from-[var(--background)]`, `via-[var(--card)]`
- Line 230: Update brand colors to use new navy palette

In featured-product-section.tsx:
- Line 37: `from-white`, `via-[var(--neutral-100)]` → `from-[var(--background)]`, `via-[var(--card)]`

**Step 3: Keep emerald/success colors**

Leave emerald colors (in-stock indicators, discount badges) unchanged - they provide good contrast on navy.

**Step 4: Remove dark: prefixes**

In hot-deals-section.tsx:
- Line 38: `dark:text-white` → `text-white`

**Step 5: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 6: Commit**

```bash
git add components/home/
git commit -m "feat: update home sections for navy theme"
```

---

## Task 7: Update Product Components

**Files:**
- Modify: `components/products/product-card.tsx`
- Modify: `components/products/product-badge.tsx`
- Modify: `components/products/product-price.tsx`
- Modify: `components/products/product-tags.tsx`
- Modify: `components/product/product-info.tsx`
- Modify: `components/product/product-tabs.tsx`
- Modify: `components/product/product-image-gallery.tsx`
- Modify: `components/product/trust-features.tsx`
- Modify: `components/product/variant-selector.tsx`

**Step 1: Update product-card.tsx**

- Line 70: `bg-white` → `bg-card`
- Line 114: `bg-white/90` → `bg-card/95`
- Line 119: `hover:bg-white` → `hover:bg-card`
- Line 151: `bg-white` → `bg-card`, `hover:bg-[var(--neutral-50)]` → `hover:bg-muted`
- Keep `text-white` and gradient overlays

**Step 2: Update product-badge.tsx**

- Line 22: `bg-white/90` → `bg-card/95`
- Keep `text-white` for colored badges (they need contrast)

**Step 3: Update product-price.tsx**

- Keep emerald colors for discount badges
- Remove `dark:` prefixes

**Step 4: Update product-tags.tsx**

- `bg-white/10` → `bg-primary/20`
- Remove `dark:` prefixes

**Step 5: Update product-info.tsx**

- Line 383, 396: `bg-white` → `bg-card`
- Keep emerald colors for stock indicators

**Step 6: Update product-tabs.tsx**

- Line 238, 433: `bg-white` → `bg-card`
- Keep emerald colors for feature highlights

**Step 7: Update product-image-gallery.tsx**

- Line 84, 101, 121: `bg-white/90` → `bg-card/95`

**Step 8: Update trust-features.tsx**

- Line 62: `bg-white` → `bg-card`

**Step 9: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 10: Commit**

```bash
git add components/products/ components/product/
git commit -m "feat: update product components for navy theme"
```

---

## Task 8: Update Shared Components

**Files:**
- Modify: `components/shared/search-dialog.tsx`
- Modify: `components/shared/section-header.tsx`
- Modify: `components/shared/countdown-timer.tsx`
- Modify: `components/shared/language-switcher.tsx`
- Modify: `components/shared/star-rating.tsx`

**Step 1: Update search-dialog.tsx**

- Line 152: `bg-white` → `bg-card`
- Remove `dark:` prefixes throughout
- `dark:border-white/10` → `border-primary/20`
- `dark:bg-white/10` → `bg-primary/20`

**Step 2: Update language-switcher.tsx**

- Remove `dark:` prefixes
- `dark:hover:bg-white/10` → `hover:bg-primary/20`

**Step 3: Keep star-rating.tsx**

- Keep amber colors for stars - they're functional

**Step 4: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 5: Commit**

```bash
git add components/shared/
git commit -m "feat: update shared components for navy theme"
```

---

## Task 9: Update UI Components

**Files:**
- Modify: `components/ui/alert-dialog.tsx`
- Modify: `components/ui/dialog.tsx`
- Modify: `components/ui/sheet.tsx`

**Step 1: Update overlay backgrounds**

These use `bg-black/10` for overlays. On a dark theme, we need more opacity:
- `bg-black/10` → `bg-black/50`

**Step 2: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 3: Commit**

```bash
git add components/ui/
git commit -m "feat: update UI overlays for navy theme"
```

---

## Task 10: Update Category and Shop Components

**Files:**
- Modify: `components/category/category-filters.tsx`
- Modify: `components/category/category-filters-mobile.tsx`
- Modify: `components/shop/shop-filters.tsx`
- Modify: `components/shop/shop-filters-mobile.tsx`
- Modify: `components/shop/shop-empty-state.tsx`

**Step 1: Review text-white usage**

These components use `text-white` for buttons - keep as-is since buttons need white text on primary backgrounds.

**Step 2: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 3: Commit (if changes made)**

```bash
git add components/category/ components/shop/
git commit -m "feat: verify category and shop components for navy theme"
```

---

## Task 11: Update Provider Components

**Files:**
- Modify: `components/providers/toast-provider.tsx`

**Step 1: Update toast styling**

- Line 12: `bg-white` → `bg-card`
- Remove `dark:` prefixes

**Step 2: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 3: Commit**

```bash
git add components/providers/
git commit -m "feat: update toast provider for navy theme"
```

---

## Task 12: Update Auth Components

**Files:**
- Modify: `components/auth/forgot-password-form.tsx`
- Modify: `components/auth/auth-modal.tsx`

**Step 1: Update success/error colors**

Keep green/red for success/error states - they're functional.

**Step 2: Update auth-modal gradient**

- Line 58: Update gradient to use navy colors

**Step 3: Run build to verify**

Run: `npm run build`
Expected: PASS

**Step 4: Commit**

```bash
git add components/auth/
git commit -m "feat: update auth components for navy theme"
```

---

## Task 13: Visual Testing

**Step 1: Start dev server**

Run: `npm run dev`

**Step 2: Visual inspection checklist**

- [ ] Homepage hero loads with navy background
- [ ] Product cards have navy card background with white product images visible
- [ ] Header is readable with proper contrast
- [ ] Footer maintains dark styling
- [ ] Buttons have correct primary blue color
- [ ] Links show correct link blue (#78A6D2)
- [ ] Star ratings show gold/amber color
- [ ] In-stock badges show emerald green
- [ ] Forms have white input fields with navy text
- [ ] Shadows are visible on dark background

**Step 3: Take screenshots for client**

Use browser dev tools or screenshot tool.

---

## Task 14: Final Commit and Push

**Step 1: Verify all changes**

Run: `git status`

**Step 2: Run final build**

Run: `npm run build`
Expected: PASS

**Step 3: Push branch for review**

```bash
git push -u origin feat/navy-color-scheme
```

**Step 4: Report to user**

Provide:
- Branch name: `feat/navy-color-scheme`
- Summary of changes
- Instructions to preview
- How to merge or revert
