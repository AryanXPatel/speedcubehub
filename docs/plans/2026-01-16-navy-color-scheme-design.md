# Navy Color Scheme Design

**Date:** 2026-01-16
**Status:** Approved
**Purpose:** Replace current burgundy/white theme with client's navy blue color scheme

## Overview

Full replacement of the SpeedCubeHub color system from a light burgundy theme to a dark navy blue theme. The site will be dark-only (no light/dark toggle). Implementation on a separate branch allows easy reversion if client disapproves.

## Decisions Made

| Decision | Choice |
|----------|--------|
| Scope | Full replacement, revertible via git branch |
| Color translation | Full system (derive complete navy scale) |
| Light/dark mode | Dark-only, remove toggle |
| Functional colors | Keep success/warning/error as-is, ensure contrast |
| Product images | No special treatment (white bg pops on dark) |

## Color System

### Base Colors (Client Spec)

```
Background:     #071726 (deep navy)
Primary:        #194E80 (action blue)
Primary Hover:  #1F5F99 (brighter blue)
Link:           #78A6D2 (soft blue)
Link Hover:     #194E80
Text:           #FFFFFF
Border:         #194E80
Shadow:         #00000033
```

### Derived Navy Scale (50-950)

```
navy-50:   #E8EEF4 (tints for subtle highlights)
navy-100:  #C5D4E4
navy-200:  #9DB8D1
navy-300:  #78A6D2 (matches link color)
navy-400:  #4A7DB0
navy-500:  #1F5F99 (matches hover)
navy-600:  #194E80 (primary)
navy-700:  #0F3A5E
navy-800:  #0A2236 (variant hover bg)
navy-900:  #071726 (main background)
navy-950:  #040D16 (deeper for contrast)
```

### Semantic Mapping

```
--primary:            #194E80 (navy-600)
--primary-foreground: #FFFFFF
--secondary:          transparent
--secondary-foreground: #FFFFFF
--background:         #071726 (navy-900)
--foreground:         #FFFFFF
--muted:              #0A2236 (navy-800)
--muted-foreground:   #78A6D2 (navy-300)
--accent:             #0A2236
--accent-foreground:  #FFFFFF
--border:             #194E80
--input:              #FFFFFF (white bg, navy text)
--ring:               #78A6D2
```

### Cards & Surfaces

```
--card:               #0A2236 (navy-800)
--card-foreground:    #FFFFFF
--popover:            #0A2236
--popover-foreground: #FFFFFF
```

### Functional Colors (Contrast-Adjusted)

```
--success:     #34D399 (emerald, brighter for dark bg)
--warning:     #FBBF24 (amber)
--destructive: #F87171 (red, lightened)
--gold:        #FCD34D (ratings/stars)
--info:        #78A6D2 (link blue)
```

### Shadows (Dark Theme Adapted)

```
--shadow-xs:         0 1px 2px #00000040
--shadow-sm:         0 1px 3px #00000050, 0 1px 2px #00000040
--shadow-md:         0 4px 6px #00000050
--shadow-lg:         0 10px 15px #00000060
--shadow-card:       0 2px 8px #00000040
--shadow-card-hover: 0 8px 24px #00000060, 0 0 0 1px #194E8040
```

### Button States

**Primary Button:**
```
default:  bg #194E80, text #FFFFFF, border #194E80
hover:    bg #1F5F99, border #1F5F99, subtle lift shadow
```

**Secondary/Ghost Button:**
```
default:  bg transparent, text #FFFFFF, border #194E80
hover:    bg #071726, border #194E80
```

### Input States

```
default:  bg #FFFFFF, text #071726, border #194E80
hover:    bg #F5F5F5
focus:    ring #78A6D2
```

## Implementation Scope

### Primary File

**`app/globals.css`:**
- Replace `:root` variables with navy palette
- Remove `.dark` class entirely
- Update utility classes (`.glass`, `.text-gradient`, `.bg-section-*`)
- Adjust scrollbar, selection, focus ring colors

### Secondary Files to Review

| Area | Files | Check For |
|------|-------|-----------|
| Header/Nav | `components/layout/header.tsx` | Link colors, hover states |
| Footer | `components/layout/footer.tsx` | Background, text colors |
| Buttons | `components/ui/button.tsx` | Variant classes |
| Cards | `components/ui/card.tsx`, `components/products/` | Background, borders |
| Inputs | `components/ui/input.tsx` | Border, focus states |
| Badges | `components/shared/` | Hardcoded colors |

### Out of Scope

- Product images (white bg will pop on dark)
- Brand logos
- Component logic/functionality
- Layout structure

## Git Strategy

1. Create branch `feat/navy-color-scheme`
2. Implement color changes
3. Deploy preview for client review
4. Merge to main or discard based on feedback

## Effects Updates

| Effect | Current | New |
|--------|---------|-----|
| `.glass` | White-tinted blur | `#07172699` navy-tinted blur |
| `.text-gradient` | Burgundy gradient | `#78A6D2` → `#194E80` blue gradient |
| `::selection` | Burgundy highlight | `#194E8040` blue highlight |
| Scrollbar | Neutral gray | `#194E80` navy |
