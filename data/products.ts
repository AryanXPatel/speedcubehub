import type { Product } from "@/types";

// Placeholder cube images from Unsplash
const cubeImg1 = "https://images.unsplash.com/photo-1577401239170-897942555fb3?w=600&q=80";
const cubeImg2 = "https://images.unsplash.com/photo-1591991731833-b4807cf7ef94?w=600&q=80";
const cubeImg3 = "https://images.unsplash.com/photo-1587837073080-448bc6a2329b?w=600&q=80";

export const products: Product[] = [
  // Flagship / Smart Cubes
  {
    id: "gan-356-i3",
    name: "GAN 356 i3 Bluetooth Smart Speed Cube",
    slug: "gan-356-i3-bluetooth",
    variantId: "static-variant-gan-356-i3",
    price: 225,
    currency: "AED",
    rating: 4.9,
    reviewsCount: 89,
    image: cubeImg1,
    tags: [
      { label: "Smart", type: "tech" },
      { label: "Bluetooth", type: "tech" },
      { label: "App", type: "feature" },
    ],
    badges: ["SMART_TECH"],
    category: "smart-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "competition",
    isFlagship: true,
    specs: [
      { icon: "Gyroscope01Icon", label: "Tracking", value: "Gyroscope 3.0" },
      { icon: "Battery01Icon", label: "Battery", value: "15 Hours" },
      { icon: "SmartPhone01Icon", label: "App", value: "CubeStation" },
    ],
    description: "Train Smarter. Solve Faster.",
  },
  {
    id: "gan-14-maglev-pro",
    name: "GAN 14 MagLev Pro",
    slug: "gan-14-maglev-pro",
    variantId: "static-variant-gan-14-maglev-pro",
    price: 249,
    currency: "AED",
    rating: 4.95,
    reviewsCount: 156,
    image: cubeImg2,
    tags: [
      { label: "MagLev", type: "tech" },
      { label: "56g", type: "weight" },
      { label: "UV Coated", type: "feature" },
    ],
    badges: ["FLAGSHIP", "PRO"],
    category: "3x3-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "competition",
    isFlagship: true,
    specs: [
      { icon: "Magnet01Icon", label: "Weight", value: "56g" },
      { icon: "Settings01Icon", label: "Pieces", value: "48pcs" },
      { icon: "Ruler01Icon", label: "Size", value: "56mm" },
    ],
    description: "Experience the future of speedcubing.",
  },
  {
    id: "gan-12-maglev-uv",
    name: "GAN 12 M MagLev UV 3x3 Magnetic Speedcube",
    slug: "gan-12-maglev-uv",
    variantId: "static-variant-gan-12-maglev-uv",
    price: 219,
    currency: "AED",
    rating: 4.8,
    reviewsCount: 127,
    image: cubeImg3,
    tags: [
      { label: "MagLev", type: "tech" },
      { label: "55g", type: "weight" },
      { label: "UV Coated", type: "feature" },
    ],
    badges: ["PRO"],
    category: "3x3-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "competition",
    isFlagship: true,
  },
  {
    id: "gan-11-pro-black",
    name: "GAN 11 M Pro Black Matte 3x3 Magnetic",
    slug: "gan-11-pro-black",
    variantId: "static-variant-gan-11-pro-black",
    price: 123,
    originalPrice: 145,
    currency: "AED",
    rating: 4.7,
    reviewsCount: 198,
    image: cubeImg1,
    tags: [
      { label: "Magnetic", type: "tech" },
      { label: "55g", type: "weight" },
      { label: "Frosted", type: "feature" },
    ],
    badges: ["SALE"],
    category: "3x3-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "competition",
  },

  // Best Sellers / Mid-range
  {
    id: "gan-356-m-standard",
    name: "GAN 356 M Standard Magnetic 3x3",
    slug: "gan-356-m-standard",
    variantId: "static-variant-gan-356-m-standard",
    price: 99,
    originalPrice: 105,
    currency: "AED",
    rating: 4.6,
    reviewsCount: 432,
    image: cubeImg2,
    tags: [
      { label: "Magnetic", type: "tech" },
      { label: "88g", type: "weight" },
      { label: "Adjustable", type: "feature" },
    ],
    badges: ["PRO"],
    category: "3x3-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "intermediate",
  },
  {
    id: "gan-356-rs",
    name: "GAN 356 RS Non Magnetic Speedcube",
    slug: "gan-356-rs",
    variantId: "static-variant-gan-356-rs",
    price: 45,
    originalPrice: 63,
    currency: "AED",
    rating: 4.4,
    reviewsCount: 298,
    image: cubeImg3,
    tags: [
      { label: "Non-Magnetic", type: "tech" },
      { label: "ABS v3", type: "feature" },
    ],
    badges: ["SALE"],
    category: "3x3-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "beginner",
  },
  {
    id: "gan-251-m-pro",
    name: "GAN 251 M Pro 2x2 Magnetic",
    slug: "gan-251-m-pro",
    variantId: "static-variant-gan-251-m-pro",
    price: 122,
    currency: "AED",
    rating: 4.7,
    reviewsCount: 76,
    image: cubeImg1,
    tags: [
      { label: "2x2", type: "size" },
      { label: "Magnetic", type: "tech" },
      { label: "Core Mag", type: "feature" },
    ],
    badges: ["PRO"],
    category: "2x2-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "competition",
  },
  {
    id: "gan-460-m",
    name: "GAN 460 M Stickerless 4x4 Magnetic",
    slug: "gan-460-m",
    variantId: "static-variant-gan-460-m",
    price: 203,
    currency: "AED",
    rating: 4.6,
    reviewsCount: 89,
    image: cubeImg2,
    tags: [
      { label: "4x4", type: "size" },
      { label: "Magnetic", type: "tech" },
      { label: "60mm", type: "size" },
    ],
    badges: ["POPULAR"],
    category: "big-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "intermediate",
  },
  {
    id: "gan-pyraminx",
    name: "GAN Pyraminx Standard Magnetic",
    slug: "gan-pyraminx",
    variantId: "static-variant-gan-pyraminx",
    price: 72,
    currency: "AED",
    rating: 4.5,
    reviewsCount: 54,
    image: cubeImg3,
    tags: [
      { label: "Pyraminx", type: "feature" },
      { label: "Magnetic", type: "tech" },
      { label: "ABS", type: "feature" },
    ],
    badges: [],
    category: "accessories",
    brand: "gan",
    inStock: true,
    skillLevel: "beginner",
  },
  {
    id: "gan-smart-timer",
    name: "GAN Smart Timer Dark Samurai",
    slug: "gan-smart-timer",
    variantId: "static-variant-gan-smart-timer",
    price: 105,
    currency: "AED",
    rating: 4.8,
    reviewsCount: 234,
    image: cubeImg1,
    tags: [
      { label: "Bluetooth", type: "tech" },
      { label: "0.001s", type: "feature" },
      { label: "App", type: "tech" },
    ],
    badges: ["SMART_TECH"],
    category: "accessories",
    brand: "gan",
    inStock: true,
  },

  // MoYu Products
  {
    id: "moyu-rs3m-2020",
    name: "MoYu RS3M 2020 Magnetic 3x3",
    slug: "moyu-rs3m-2020",
    variantId: "static-variant-moyu-rs3m-2020",
    price: 35,
    currency: "AED",
    rating: 4.5,
    reviewsCount: 567,
    image: cubeImg2,
    tags: [
      { label: "Magnetic", type: "tech" },
      { label: "Budget", type: "feature" },
    ],
    badges: ["POPULAR"],
    category: "3x3-cubes",
    brand: "moyu",
    inStock: true,
    skillLevel: "beginner",
  },
  {
    id: "moyu-weilong-wrm",
    name: "MoYu WeiLong WRM V9 MagLev",
    slug: "moyu-weilong-wrm-v9",
    variantId: "static-variant-moyu-weilong-wrm",
    price: 165,
    currency: "AED",
    rating: 4.8,
    reviewsCount: 145,
    image: cubeImg3,
    tags: [
      { label: "MagLev", type: "tech" },
      { label: "Ball Core", type: "feature" },
      { label: "UV", type: "feature" },
    ],
    badges: ["NEW", "PRO"],
    category: "3x3-cubes",
    brand: "moyu",
    inStock: true,
    skillLevel: "competition",
    isFlagship: true,
  },

  // QiYi Products
  {
    id: "qiyi-ms-3x3",
    name: "QiYi MS 3x3 Magnetic",
    slug: "qiyi-ms-3x3",
    variantId: "static-variant-qiyi-ms-3x3",
    price: 28,
    currency: "AED",
    rating: 4.3,
    reviewsCount: 312,
    image: cubeImg1,
    tags: [
      { label: "Magnetic", type: "tech" },
      { label: "Entry Level", type: "feature" },
    ],
    badges: [],
    category: "3x3-cubes",
    brand: "qiyi",
    inStock: true,
    skillLevel: "beginner",
  },

  // New Arrivals
  {
    id: "gan-monster-go",
    name: "GAN Monster Go 3x3",
    slug: "gan-monster-go",
    variantId: "static-variant-gan-monster-go",
    price: 55,
    currency: "AED",
    rating: 4.4,
    reviewsCount: 87,
    image: cubeImg2,
    tags: [
      { label: "Entry Level", type: "feature" },
      { label: "Smooth", type: "feature" },
    ],
    badges: ["NEW"],
    category: "3x3-cubes",
    brand: "gan",
    inStock: true,
    skillLevel: "beginner",
  },
  {
    id: "moyu-ai-cube",
    name: "MoYu AI Smart Cube 2024",
    slug: "moyu-ai-cube",
    variantId: "static-variant-moyu-ai-cube",
    price: 189,
    currency: "AED",
    rating: 4.6,
    reviewsCount: 34,
    image: cubeImg3,
    tags: [
      { label: "Smart", type: "tech" },
      { label: "AI", type: "tech" },
      { label: "App", type: "feature" },
    ],
    badges: ["NEW", "SMART_TECH"],
    category: "smart-cubes",
    brand: "moyu",
    inStock: true,
    skillLevel: "intermediate",
  },
];

// Import product service for Shopify integration
import * as productService from "@/lib/product-service";

// Synchronous helper functions (for static data fallback)
export const getHotDeals = () => products.filter((p) => p.originalPrice && p.originalPrice > p.price);
export const getNewArrivals = () => products.filter((p) => p.badges.includes("NEW"));
export const getBestSellers = () => products.filter((p) => p.reviewsCount > 100).sort((a, b) => b.reviewsCount - a.reviewsCount);
export const getFlagshipProducts = () => products.filter((p) => p.isFlagship);
export const getProductsBySkillLevel = (level: "beginner" | "intermediate" | "competition") =>
  products.filter((p) => p.skillLevel === level);
export const getProductsByCategory = (categorySlug: string) =>
  products.filter((p) => p.category === categorySlug);
export const getProductsByBrand = (brandSlug: string) =>
  products.filter((p) => p.brand === brandSlug);

// ===== ASYNC FUNCTIONS FOR SERVER COMPONENTS (Shopify-enabled) =====

// Get all products (with Shopify fallback)
export async function fetchProducts(): Promise<Product[]> {
  return productService.getProducts();
}

// Get hot deals (with Shopify fallback)
export async function fetchHotDeals(): Promise<Product[]> {
  return productService.getHotDeals();
}

// Get new arrivals (with Shopify fallback)
export async function fetchNewArrivals(): Promise<Product[]> {
  return productService.getNewArrivals();
}

// Get best sellers (with Shopify fallback)
export async function fetchBestSellers(): Promise<Product[]> {
  return productService.getBestSellers();
}

// Get flagship products (with Shopify fallback)
export async function fetchFlagshipProducts(): Promise<Product[]> {
  return productService.getFlagshipProducts();
}

// Get hero products for homepage carousel (with Shopify fallback)
export async function fetchHeroProducts(): Promise<Product[]> {
  return productService.getHeroProducts();
}

// Get products by category (with Shopify fallback)
export async function fetchProductsByCategory(categorySlug: string): Promise<Product[]> {
  return productService.getProductsByCategory(categorySlug);
}

// Get products by brand (with Shopify fallback)
export async function fetchProductsByBrand(brandSlug: string): Promise<Product[]> {
  return productService.getProductsByBrand(brandSlug);
}

// Get products by skill level (with Shopify fallback)
export async function fetchProductsBySkillLevel(
  level: "beginner" | "intermediate" | "competition"
): Promise<Product[]> {
  return productService.getProductsBySkillLevel(level);
}

// Get product by slug (with Shopify fallback)
export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  return productService.getProductBySlug(slug);
}

// Search products (with Shopify fallback)
export async function fetchSearchProducts(query: string): Promise<Product[]> {
  return productService.searchProductsQuery(query);
}

// Get products by Shopify collection handle (for subcategory pages)
export async function fetchProductsByCollectionHandle(
  collectionHandle: string
): Promise<Product[]> {
  return productService.getProductsByCollectionHandle(collectionHandle);
}
