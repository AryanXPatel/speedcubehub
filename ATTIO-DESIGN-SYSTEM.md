# Attio-Inspired Design System

> A comprehensive design system for creating refined, harmonious interfaces inspired by Attio's aesthetic. This document captures all design tokens, patterns, and principles for consistent implementation.

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Shadows & Elevation](#shadows--elevation)
6. [Border Radius](#border-radius)
7. [Animation & Motion](#animation--motion)
8. [Component Patterns](#component-patterns)
9. [Implementation Guide](#implementation-guide)

---

## Design Philosophy

### Core Principles

1. **Harmonious Restraint** - White/light backgrounds create visual breathing room. Dark sections break flow and should be used sparingly (footer only).

2. **Subtle Depth** - Use layered shadows and borders instead of color contrast for visual hierarchy.

3. **Refined Typography** - Modern geometric sans-serifs with tight letter-spacing convey precision and professionalism.

4. **Intentional Motion** - Animations should feel smooth and purposeful, not decorative.

5. **Consistent Rhythm** - Uniform spacing, card styles, and interactive states across all components.

### What to Avoid

- ❌ Dark hero sections or mid-page dark backgrounds
- ❌ Generic fonts (Inter, Roboto, Arial as display fonts)
- ❌ Purple gradients or neon accents
- ❌ Heavy drop shadows or excessive blur
- ❌ Inconsistent card styles within the same page
- ❌ Emoji in professional contexts
- ❌ ALL CAPS titles (use sentence case or title case)

---

## Color System

### Foundation Colors

```css
:root {
  /* ========== PURE WHITE FOUNDATION ========== */
  --background: oklch(1 0 0);           /* Pure white */
  --foreground: oklch(0.13 0.02 250);   /* Near black with cool tint */

  /* ========== SURFACES ========== */
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.13 0.02 250);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.13 0.02 250);
}
```

### Neutral Palette (Cool-toned)

The neutral palette uses a **250° hue** (cool blue-gray) for sophistication:

```css
:root {
  --neutral-50:  oklch(0.99 0.002 250);  /* Barely visible tint */
  --neutral-100: oklch(0.97 0.003 250);  /* Section backgrounds */
  --neutral-200: oklch(0.93 0.005 250);  /* Borders, dividers */
  --neutral-300: oklch(0.87 0.008 250);  /* Hover borders */
  --neutral-400: oklch(0.70 0.012 250);  /* Placeholder text */
  --neutral-500: oklch(0.55 0.014 250);  /* Secondary text */
  --neutral-600: oklch(0.43 0.014 250);  /* Body text */
  --neutral-700: oklch(0.33 0.015 250);  /* Strong text */
  --neutral-800: oklch(0.23 0.018 250);  /* Headings */
  --neutral-900: oklch(0.16 0.02 250);   /* Primary text, dark buttons */
  --neutral-950: oklch(0.10 0.02 250);   /* Footer background */
}
```

### Brand Colors (Rose/Burgundy)

The brand palette uses a **350° hue** (refined rose/burgundy):

```css
:root {
  --brand-50:  oklch(0.98 0.008 350);
  --brand-100: oklch(0.95 0.02 350);
  --brand-200: oklch(0.90 0.04 350);
  --brand-300: oklch(0.80 0.08 350);
  --brand-400: oklch(0.65 0.12 350);
  --brand-500: oklch(0.52 0.14 350);   /* Primary brand */
  --brand-600: oklch(0.45 0.13 350);   /* Buttons, CTAs */
  --brand-700: oklch(0.38 0.11 350);
  --brand-800: oklch(0.30 0.08 350);
  --brand-900: oklch(0.24 0.06 350);
  --brand-950: oklch(0.18 0.04 350);
}
```

### Semantic Colors

```css
:root {
  --primary: var(--brand-600);
  --primary-foreground: oklch(1 0 0);
  
  --secondary: oklch(0.97 0.003 250);
  --secondary-foreground: oklch(0.20 0.02 250);
  
  --muted: oklch(0.97 0.003 250);
  --muted-foreground: oklch(0.45 0.014 250);
  
  --accent: oklch(0.97 0.003 250);
  --accent-foreground: oklch(0.20 0.02 250);
  
  --destructive: oklch(0.55 0.20 25);
  
  /* Borders */
  --border: oklch(0.92 0.004 250);
  --input: oklch(0.92 0.004 250);
  --ring: var(--brand-500);
}
```

### Utility Colors

```css
:root {
  --success: oklch(0.62 0.17 145);   /* Green */
  --warning: oklch(0.72 0.14 65);    /* Amber */
  --info: oklch(0.58 0.14 245);      /* Blue */
  --gold: oklch(0.75 0.12 85);       /* Premium accent */
}
```

### Section Background Strategy

| Section Type | Background | Border |
|--------------|------------|--------|
| Primary content | `white` | None |
| Alternating sections | `--neutral-50` | `--neutral-100` top/bottom |
| Cards on white | `white` | `--neutral-200` |
| Cards on neutral-50 | `white` | `--neutral-200` |
| Footer | `--neutral-900` | None |

---

## Typography

### Font Stack

```tsx
// layout.tsx - Next.js font configuration
import { Plus_Jakarta_Sans, Inter, Geist_Mono } from "next/font/google";

// Display font - headings, hero text
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Body font - general text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
```

### Typography Scale

```css
/* Base styles */
body {
  font-family: var(--font-body), system-ui, -apple-system, sans-serif;
  font-feature-settings: "cv11", "ss01", "ss03";
  line-height: 1.6;
  letter-spacing: -0.011em;
}

/* Headings */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display), var(--font-body), system-ui, sans-serif;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: var(--neutral-900);
}
```

### Text Styles

```css
/* Display - Large hero text */
.text-display {
  font-family: var(--font-display);
  letter-spacing: -0.025em;
  font-weight: 600;
}

/* Eyebrow - Section labels */
.text-eyebrow {
  font-size: 0.6875rem;      /* 11px */
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--neutral-500);
}

/* Body - Paragraphs */
.text-body {
  font-size: 0.9375rem;      /* 15px */
  line-height: 1.6;
  color: var(--neutral-600);
}
```

### Heading Sizes

| Element | Desktop | Mobile | Weight |
|---------|---------|--------|--------|
| H1 (Hero) | 3.5-4rem | 2.25rem | 700-800 |
| H2 (Section) | 2-2.5rem | 1.5rem | 600-700 |
| H3 (Card) | 1.125rem | 1rem | 600 |
| Body | 0.9375rem | 0.875rem | 400 |
| Small | 0.8125rem | 0.75rem | 400-500 |

---

## Spacing & Layout

### Spacing Scale

```css
/* Base unit: 4px */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
```

### Section Padding

```css
/* Standard section */
.section-padding {
  padding-top: 4rem;      /* py-16 */
  padding-bottom: 4rem;
}

@media (min-width: 768px) {
  .section-padding {
    padding-top: 5rem;    /* md:py-20 */
    padding-bottom: 5rem;
  }
}
```

### Container

```css
.container {
  max-width: 80rem;       /* 1280px */
  margin-inline: auto;
  padding-inline: 1rem;
}

@media (min-width: 640px) {
  .container {
    padding-inline: 1.5rem;
  }
}
```

### Grid Gaps

| Context | Gap | Tailwind |
|---------|-----|----------|
| Product cards | 1rem / 1.25rem | `gap-4 md:gap-5` |
| Section cards | 1.25rem / 1.5rem | `gap-5 md:gap-6` |
| Form elements | 0.75rem | `gap-3` |

---

## Shadows & Elevation

### Shadow Tokens

```css
:root {
  /* Subtle shadows for Attio-like depth */
  --shadow-xs: 0 1px 2px oklch(0 0 0 / 3%);
  
  --shadow-sm: 
    0 1px 3px oklch(0 0 0 / 4%), 
    0 1px 2px oklch(0 0 0 / 3%);
  
  --shadow-md: 
    0 4px 6px -1px oklch(0 0 0 / 5%), 
    0 2px 4px -1px oklch(0 0 0 / 3%);
  
  --shadow-lg: 
    0 10px 15px -3px oklch(0 0 0 / 5%), 
    0 4px 6px -2px oklch(0 0 0 / 3%);
  
  --shadow-xl: 
    0 20px 25px -5px oklch(0 0 0 / 6%), 
    0 10px 10px -5px oklch(0 0 0 / 3%);
  
  /* Card-specific (key for Attio style) */
  --shadow-card: 
    0 1px 3px oklch(0 0 0 / 4%), 
    0 1px 2px oklch(0 0 0 / 2%);
  
  --shadow-card-hover: 
    0 12px 24px -4px oklch(0 0 0 / 8%), 
    0 4px 8px -2px oklch(0 0 0 / 4%);
}
```

### Elevation Pattern

```tsx
// Card with hover elevation
<div className={cn(
  "bg-white rounded-xl",
  "border border-[var(--neutral-200)]",
  "shadow-[var(--shadow-card)]",
  "transition-all duration-300",
  "hover:border-[var(--neutral-300)]",
  "hover:shadow-[var(--shadow-card-hover)]",
  "hover:-translate-y-1"
)}>
```

---

## Border Radius

### Radius Scale

```css
:root {
  --radius: 0.625rem;     /* 10px - base */
  
  --radius-sm: calc(var(--radius) - 4px);   /* 6px */
  --radius-md: calc(var(--radius) - 2px);   /* 8px */
  --radius-lg: var(--radius);                /* 10px */
  --radius-xl: calc(var(--radius) + 4px);   /* 14px */
  --radius-2xl: calc(var(--radius) + 8px);  /* 18px */
  --radius-full: 9999px;
}
```

### Usage

| Element | Radius | Tailwind |
|---------|--------|----------|
| Buttons | `--radius-lg` | `rounded-lg` |
| Cards | `--radius-xl` | `rounded-xl` |
| Badges | `--radius-full` | `rounded-full` |
| Inputs | `--radius-lg` | `rounded-lg` |
| Modals | `--radius-2xl` | `rounded-2xl` |
| Icons containers | `--radius-lg` | `rounded-lg` |

---

## Animation & Motion

### Timing Functions

```css
:root {
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Duration Scale

```css
:root {
  --duration-instant: 50ms;
  --duration-fast: 100ms;
  --duration-normal: 150ms;
  --duration-moderate: 250ms;
  --duration-slow: 350ms;
  --duration-slower: 500ms;
}
```

### Key Animations

```css
/* Fade in up - for cards, content */
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fade-in-up var(--duration-moderate) var(--ease-out-expo) forwards;
}

/* Float - for hero images */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.animate-float {
  animation: float 4s ease-in-out infinite;
}

/* Subtle pulse - for live indicators */
@keyframes subtle-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```

### Stagger Pattern

```tsx
// Staggered card animations
{items.map((item, index) => (
  <div
    key={item.id}
    className="animate-fade-in-up"
    style={{ animationDelay: `${index * 50}ms` }}
  >
    <Card item={item} />
  </div>
))}
```

### Interactive States

```css
/* Card hover */
.card-hover {
  transition: all var(--duration-moderate) var(--ease-out-expo);
  box-shadow: var(--shadow-card);
}

.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card-hover);
}

/* Button hover */
.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px oklch(0.45 0.13 350 / 25%);
}

/* Link with arrow */
.group:hover .arrow-icon {
  transform: translateX(2px);
}
```

---

## Component Patterns

### Card Pattern

```tsx
<div className={cn(
  // Base
  "bg-white rounded-xl overflow-hidden",
  "border border-[var(--neutral-200)]",
  
  // Shadow & Elevation
  "shadow-[var(--shadow-card)]",
  
  // Transitions
  "transition-all duration-300",
  
  // Hover states
  "hover:border-[var(--neutral-300)]",
  "hover:shadow-[var(--shadow-card-hover)]",
  "hover:-translate-y-1"
)}>
  {/* Content */}
</div>
```

### Section Header Pattern

```tsx
<div className="mb-8 md:mb-10 text-center">
  {/* Eyebrow */}
  <p className="text-eyebrow text-[var(--neutral-500)] mb-2">
    SECTION LABEL
  </p>
  
  {/* Title */}
  <h2 className="text-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--neutral-900)]">
    Section Title
  </h2>
  
  {/* Description (optional) */}
  <p className="mt-3 text-sm md:text-base text-[var(--neutral-600)] max-w-xl mx-auto">
    Section description text.
  </p>
</div>
```

### Button Patterns

```tsx
// Primary CTA
<Button className={cn(
  "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
  "text-white font-medium",
  "transition-all duration-200",
  "hover:shadow-lg hover:shadow-[var(--brand-500)]/20",
  "hover:-translate-y-0.5"
)}>
  Primary Action
</Button>

// Secondary/Outline
<Button variant="outline" className={cn(
  "border-[var(--neutral-200)]",
  "text-[var(--neutral-700)]",
  "hover:bg-[var(--neutral-50)]",
  "hover:border-[var(--neutral-300)]"
)}>
  Secondary Action
</Button>

// Dark button (on white bg)
<Button className={cn(
  "bg-[var(--neutral-900)] hover:bg-[var(--neutral-800)]",
  "text-white"
)}>
  Dark Action
</Button>
```

### Icon Container Pattern

```tsx
<div className={cn(
  "w-10 h-10 rounded-lg",
  "bg-white border border-[var(--neutral-200)]",
  "flex items-center justify-center",
  "shadow-sm",
  "group-hover:border-[var(--brand-200)]",
  "transition-colors duration-200"
)}>
  <Icon className="w-5 h-5 text-[var(--neutral-600)] group-hover:text-[var(--brand-600)]" />
</div>
```

### Badge Pattern

```tsx
// Brand badge
<Badge className="bg-[var(--brand-600)] text-white px-3 py-1 text-[10px] font-semibold">
  NEW
</Badge>

// Success badge
<Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1">
  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-subtle-pulse" />
  In Stock
</Badge>

// Neutral badge
<Badge variant="outline" className="border-[var(--neutral-200)] text-[var(--neutral-600)]">
  Category
</Badge>
```

---

## Implementation Guide

### 1. Font Setup (Next.js)

```tsx
// app/layout.tsx
import { Plus_Jakarta_Sans, Inter } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html className={`${plusJakarta.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

### 2. CSS Variables Setup

```css
/* globals.css */
@import "tailwindcss";

:root {
  /* Copy all color tokens from Color System section */
  /* Copy all shadow tokens from Shadows section */
  /* Copy all animation tokens from Animation section */
}

@layer base {
  body {
    @apply bg-background text-foreground;
    font-family: var(--font-body), system-ui, sans-serif;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-display), var(--font-body), sans-serif;
    letter-spacing: -0.025em;
  }
}
```

### 3. Section Structure

```tsx
// Typical page structure
<main>
  <HeroSection />           {/* bg-white with subtle gradients */}
  <TrustSection />          {/* bg-[var(--neutral-50)] */}
  <ContentSection />        {/* bg-white */}
  <FeaturedSection />       {/* bg-[var(--neutral-50)] */}
  <ProductsSection />       {/* bg-white */}
  <StatsSection />          {/* bg-[var(--neutral-50)] */}
  <TestimonialsSection />   {/* bg-[var(--neutral-50)] */}
  <NewsletterSection />     {/* bg-white */}
  <Footer />                {/* bg-[var(--neutral-900)] - ONLY dark section */}
</main>
```

### 4. Responsive Breakpoints

```tsx
// Standard responsive pattern
<div className={cn(
  // Mobile first
  "py-12 px-4",
  "text-sm",
  "grid-cols-1",
  
  // Tablet
  "md:py-16 md:px-6",
  "md:text-base",
  "md:grid-cols-2",
  
  // Desktop
  "lg:py-20",
  "lg:grid-cols-3"
)}>
```

### 5. Key Principles Checklist

- [ ] All backgrounds are white or neutral-50 (except footer)
- [ ] Cards use `border-[var(--neutral-200)]` not solid backgrounds
- [ ] Shadows are subtle (use `--shadow-card` tokens)
- [ ] Typography uses Plus Jakarta Sans for display, Inter for body
- [ ] Letter-spacing is negative on headings (-0.025em)
- [ ] Animations use `ease-out-expo` timing
- [ ] Hover states include subtle `-translate-y` lift
- [ ] Brand color is used sparingly (CTAs, accents, not backgrounds)
- [ ] Eyebrow text is 11px, uppercase, 600 weight, 0.08em spacing
- [ ] No emojis in professional UI

---

## Quick Reference

### Color Usage

| Use Case | Light Theme |
|----------|-------------|
| Page background | `white` |
| Section alt bg | `--neutral-50` |
| Card background | `white` |
| Card border | `--neutral-200` |
| Card border hover | `--neutral-300` |
| Primary text | `--neutral-900` |
| Body text | `--neutral-600` |
| Secondary text | `--neutral-500` |
| Muted text | `--neutral-400` |
| Primary button | `--brand-600` |
| Primary hover | `--brand-500` |
| Footer bg | `--neutral-900` |

### Typography Quick Reference

| Element | Font | Size | Weight | Spacing |
|---------|------|------|--------|---------|
| Hero H1 | Display | 3.5rem | 700 | -0.025em |
| Section H2 | Display | 2rem | 600 | -0.025em |
| Card H3 | Display | 1rem | 600 | -0.025em |
| Body | Body | 0.9375rem | 400 | -0.011em |
| Eyebrow | Body | 0.6875rem | 600 | 0.08em |

### Shadow Quick Reference

| State | Shadow Token |
|-------|--------------|
| Card default | `--shadow-card` |
| Card hover | `--shadow-card-hover` |
| Button hover | Brand shadow with /20 opacity |
| Dropdown | `--shadow-lg` |

---

## Credits

This design system is inspired by [Attio](https://attio.com) - a modern CRM known for its refined, harmonious interface design. Additional inspiration from Linear, Vercel, and other contemporary SaaS interfaces.

---

*Last updated: January 2025*
