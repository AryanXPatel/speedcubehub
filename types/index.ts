// Product Types
export interface ProductTag {
  label: string;
  type: "feature" | "weight" | "size" | "tech";
}

export type ProductBadge = "NEW" | "PRO" | "POPULAR" | "SALE" | "FLAGSHIP" | "SMART_TECH";

export interface ProductSpec {
  icon: string;
  label: string;
  value: string;
}

export interface ProductVariantOption {
  name: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  available: boolean;
  image?: string;
  options: ProductVariantOption[];
  sku?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  currency: "AED";
  rating: number;
  reviewsCount: number;
  image: string;
  images?: string[];
  tags: ProductTag[];
  badges: ProductBadge[];
  category: string;
  brand: string;
  inStock: boolean;
  skillLevel?: "beginner" | "intermediate" | "competition";
  isFlagship?: boolean;
  specs?: ProductSpec[];
  description?: string;
  // Shopify integration fields
  variantId?: string; // Default/selected variant GID for cart operations
  shopifyId?: string; // Shopify product GID
  shopifyTags?: string[]; // Raw Shopify tags for filtering (e.g., "Magnetic", "Budget", "4x4")
  variants?: ProductVariant[]; // All available variants
  options?: { name: string; values: string[] }[]; // Product options (Color, Size, etc.)
}

// Category Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  productCount: number;
  description?: string;
}

// Brand Types
export interface Brand {
  id: string;
  name: string;
  logo: string;
  slug: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  content: string;
  author: string;
  role: string;
  rating: number;
  avatar?: string;
  verified?: boolean;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  featured?: boolean;
}

// Trust Badge Types
export interface TrustBadge {
  id: string;
  icon: string;
  title: string;
  description: string;
}

// Stat Types
export interface Stat {
  icon: string;
  value: string;
  label: string;
}

// Skill Level Types
export interface SkillLevel {
  id: string;
  level: "beginner" | "intermediate" | "competition";
  title: string;
  subtitle: string;
  color: string;
  image: string;
  priceRange: string;
  features: string[];
  recommendedProduct?: Product;
}

// Hero Slide Types
export interface HeroSlide {
  id: string;
  badge?: string;
  stockBadge?: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specs?: ProductSpec[];
  price: number;
  currency: "AED";
  ctaPrimary: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
}

// Feature Types (for Why GAN section)
export interface Feature {
  icon: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

// Instagram Post Types
export interface InstagramPost {
  id: string;
  image: string;
  link: string;
  likes?: number;
}

// Footer Types
export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

// Contact Info Types
export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  whatsapp?: string;
}

// Featured Product Types (for spotlight section)
export interface FeaturedProduct {
  id: string;
  eyebrow: string;
  name: string;
  rating: number;
  reviewsCount: number;
  description: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}
