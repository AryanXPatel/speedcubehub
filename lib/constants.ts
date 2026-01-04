// ============================================
// SPEEDCUBEHUB DESIGN SYSTEM CONSTANTS
// Premium Design Inspired by Attio, Vercel, Linear
// ============================================

// Brand Colors (OKLCH)
export const BRAND_COLORS = {
  // Primary Burgundy Palette
  burgundy: {
    50: "oklch(0.97 0.01 15)",
    100: "oklch(0.93 0.03 15)",
    200: "oklch(0.85 0.06 15)",
    300: "oklch(0.75 0.10 15)",
    400: "oklch(0.60 0.14 15)",
    500: "oklch(0.50 0.16 15)", // Primary
    600: "oklch(0.42 0.15 15)", // CTAs
    700: "oklch(0.35 0.13 15)",
    800: "oklch(0.28 0.10 15)",
    900: "oklch(0.22 0.07 15)",
    950: "oklch(0.15 0.04 15)",
  },
  // Accent Colors
  gold: "oklch(0.78 0.14 85)",
  success: "oklch(0.65 0.15 145)",
  warning: "oklch(0.75 0.14 65)",
  info: "oklch(0.60 0.12 240)",
  // Neutrals
  navy: "oklch(0.16 0.008 65)",
} as const;

// Skill Level Colors (with better visual hierarchy)
export const SKILL_COLORS = {
  beginner: {
    primary: "#22c55e",
    light: "#dcfce7",
    border: "oklch(0.65 0.15 145)",
  },
  intermediate: {
    primary: "#3b82f6",
    light: "#dbeafe",
    border: "oklch(0.60 0.12 240)",
  },
  competition: {
    primary: "oklch(0.50 0.16 15)",
    light: "oklch(0.97 0.01 15)",
    border: "oklch(0.50 0.16 15)",
  },
} as const;

// Badge Colors (refined for premium look)
export const BADGE_COLORS = {
  NEW: {
    bg: "bg-[oklch(0.42_0.15_15)]",
    text: "text-white",
    hover: "hover:bg-[oklch(0.50_0.16_15)]",
  },
  PRO: {
    bg: "bg-neutral-900 dark:bg-white",
    text: "text-white dark:text-neutral-900",
    hover: "hover:bg-neutral-800",
  },
  POPULAR: {
    bg: "bg-[oklch(0.42_0.15_15)]",
    text: "text-white",
    hover: "hover:bg-[oklch(0.50_0.16_15)]",
  },
  SALE: {
    bg: "bg-emerald-600",
    text: "text-white",
    hover: "hover:bg-emerald-500",
  },
  FLAGSHIP: {
    bg: "bg-gradient-to-r from-amber-400 to-amber-500",
    text: "text-black font-semibold",
    hover: "hover:from-amber-300 hover:to-amber-400",
  },
  SMART_TECH: {
    bg: "bg-blue-600",
    text: "text-white",
    hover: "hover:bg-blue-500",
  },
  IN_STOCK: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-600",
    hover: "hover:bg-emerald-500/20",
  },
} as const;

// Site Config
export const SITE_CONFIG = {
  name: "SpeedCubeHub",
  tagline: "UAE's Premier Cube Store",
  description:
    "UAE's premier destination for competition-grade speedcubes. Same-day Dubai delivery.",
  phone: "+971 56 910 0882",
  email: "support@speedcubehub.ae",
  whatsapp: "+971569100882", // WhatsApp number without spaces for wa.me links
  whatsappDisplay: "+971 56 910 0882", // Display format
  address: "Dubai, UAE",
  social: {
    instagram: "@SpeedCubeHub",
    facebook: "SpeedCubeHub",
    twitter: "SpeedCubeHub",
    tiktok: "@SpeedCubeHub",
  },
} as const;

// Announcement Messages
export const ANNOUNCEMENTS = [
  "FREE UAE DELIVERY ON ORDERS OVER AED 150 — SAME DAY DUBAI DISPATCH",
] as const;

// Currency
export const DEFAULT_CURRENCY = "AED" as const;

// Breakpoints (matches Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

// Animation Configuration (Linear/Attio Inspired)
export const ANIMATION = {
  // Durations (ms)
  duration: {
    instant: 50,
    fast: 100,
    normal: 200,
    moderate: 300,
    slow: 400,
    slower: 600,
    slowest: 800,
  },
  // Easing Functions (CSS)
  easing: {
    outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
    outQuart: "cubic-bezier(0.25, 1, 0.5, 1)",
    inOutCubic: "cubic-bezier(0.65, 0, 0.35, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  // Specific animations
  marquee: 30000, // 30 seconds for full loop
  carousel: 5000, // 5 seconds per slide
  spotlight: 4000, // 4 seconds for spotlight pulse
  countUp: 2000, // 2 seconds for count-up animation
} as const;

// Typography Scale (8pt system)
export const TYPOGRAPHY = {
  // Font sizes (rem)
  size: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
    "6xl": "3.75rem", // 60px
    "7xl": "4.5rem", // 72px
  },
  // Line heights
  lineHeight: {
    tight: 1.1,
    snug: 1.25,
    normal: 1.5,
    relaxed: 1.625,
    arabic: 1.7, // Increased for Arabic text
  },
  // Letter spacing
  tracking: {
    tight: "-0.02em",
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
  },
} as const;

// Spacing Scale (8pt base)
export const SPACING = {
  0: "0",
  0.5: "2px",
  1: "4px",
  1.5: "6px",
  2: "8px",
  2.5: "10px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
  20: "80px",
  24: "96px",
  32: "128px",
} as const;

// Z-Index Scale
export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  toast: 1080,
} as const;

// Container Max Widths
export const CONTAINER = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1400px",
} as const;
