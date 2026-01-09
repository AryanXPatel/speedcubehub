// Product Service
// Bridges Shopify products to the app's Product type

import type { Product, ProductTag, ProductBadge } from "@/types";
import {
  isShopifyEnabled,
  getAllProducts as shopifyGetAllProducts,
  getProductsByTag as shopifyGetProductsByTag,
  getProductsByCollection as shopifyGetProductsByCollection,
  getProductByHandle as shopifyGetProductByHandle,
  searchProducts as shopifySearchProducts,
  type ShopifyProduct,
} from "./shopify";
import { products as staticProducts } from "@/data/products";

// Normalize Unicode multiplication sign (×) to ASCII "x" for tag comparison
function normalizeMultiplicationSign(str: string): string {
  return str.replace(/×/g, "x");
}

// Brand mapping from Shopify vendor to internal brand slug
const vendorToBrand: Record<string, string> = {
  GAN: "gan",
  GANCUBE: "gan",
  MoYu: "moyu",
  QiYi: "qiyi",
  "X-Man": "xman",
  YJ: "yj",
  DaYan: "dayan",
  Cubing: "other",
};

// Category mapping from Shopify productType to internal category
const productTypeToCategory: Record<string, string> = {
  "3x3": "3x3-cubes",
  "2x2": "2x2-cubes",
  "4x4": "big-cubes",
  "5x5": "big-cubes",
  "6x6": "big-cubes",
  "7x7": "big-cubes",
  "8x8": "big-cubes",
  "9x9": "big-cubes",
  "10x10": "big-cubes",
  "11x11": "big-cubes",
  "12x12": "big-cubes",
  "13x13": "big-cubes",
  "15x15": "big-cubes",
  "21x21": "big-cubes",
  Pyraminx: "special-puzzles",
  Megaminx: "special-puzzles",
  Skewb: "special-puzzles",
  "Square-1": "special-puzzles",
  Timer: "accessories",
  Accessories: "accessories",
  "Smart Cube": "smart-cubes",
  Lube: "accessories",
  // Bundles category mappings
  "Combo Sets": "bundles",
  "Combo Set": "bundles",
  Bundle: "bundles",
  // Bags & Cases category mappings
  "Cube Bag": "accessories",
  Bag: "accessories",
  Case: "accessories",
};

// Big cube size tags for category detection
const bigCubeSizes = ["4x4", "5x5", "6x6", "7x7", "8x8", "9x9", "10x10", "11x11", "12x12", "13x13", "15x15", "21x21"];

// Determine category from product type or tags
function determineCategory(shopifyProduct: ShopifyProduct): string {
  // Check product type first (normalize Unicode)
  const productType = normalizeMultiplicationSign(shopifyProduct.productType?.toLowerCase() || "");

  for (const [key, value] of Object.entries(productTypeToCategory)) {
    if (productType.includes(key.toLowerCase())) {
      return value;
    }
  }

  // Check tags for category hints (normalize Unicode)
  const tags = shopifyProduct.tags.map((t) => normalizeMultiplicationSign(t.toLowerCase()));

  if (tags.includes("3x3") || tags.includes("3x3 cube")) return "3x3-cubes";
  if (tags.includes("2x2") || tags.includes("2x2 cube")) return "2x2-cubes";
  if (tags.some((t) => bigCubeSizes.includes(t))) return "big-cubes";
  if (tags.includes("smart cube") || tags.includes("bluetooth")) return "smart-cubes";
  if (tags.includes("timer") || tags.includes("accessory") || tags.includes("accessories") || tags.includes("bag") || tags.includes("case") || tags.includes("cube bag")) return "accessories";
  if (tags.some((t) => ["pyraminx", "megaminx", "skewb", "square-1"].includes(t))) return "special-puzzles";
  if (tags.includes("combo set") || tags.includes("bundle") || tags.includes("combo sets")) return "bundles";

  return "3x3-cubes"; // Default category
}

// Determine skill level from tags
function determineSkillLevel(
  tags: string[]
): "beginner" | "intermediate" | "competition" | undefined {
  const lowerTags = tags.map((t) => t.toLowerCase());
  
  if (lowerTags.includes("beginner") || lowerTags.includes("entry level")) {
    return "beginner";
  }
  if (lowerTags.includes("intermediate")) {
    return "intermediate";
  }
  if (lowerTags.includes("competition") || lowerTags.includes("pro") || lowerTags.includes("flagship")) {
    return "competition";
  }
  
  return undefined;
}

// Convert Shopify tags to ProductTag array
function convertTags(shopifyProduct: ShopifyProduct): ProductTag[] {
  const tags: ProductTag[] = [];
  const lowerTags = shopifyProduct.tags.map((t) => t.toLowerCase());
  
  // Tech tags
  if (lowerTags.some((t) => t.includes("magnetic") || t.includes("magnet"))) {
    tags.push({ label: "Magnetic", type: "tech" });
  }
  if (lowerTags.includes("maglev")) {
    tags.push({ label: "MagLev", type: "tech" });
  }
  if (lowerTags.includes("bluetooth") || lowerTags.includes("smart")) {
    tags.push({ label: "Smart", type: "tech" });
  }
  if (lowerTags.includes("bluetooth")) {
    tags.push({ label: "Bluetooth", type: "tech" });
  }
  
  // Feature tags
  if (lowerTags.includes("uv") || lowerTags.includes("uv coated")) {
    tags.push({ label: "UV Coated", type: "feature" });
  }
  if (lowerTags.includes("stickerless")) {
    tags.push({ label: "Stickerless", type: "feature" });
  }
  if (lowerTags.includes("frosted")) {
    tags.push({ label: "Frosted", type: "feature" });
  }
  
  // Size/weight from variant title or product description
  const variant = shopifyProduct.variants.edges[0]?.node;
  if (variant?.title && variant.title !== "Default Title") {
    tags.push({ label: variant.title, type: "feature" });
  }
  
  return tags.slice(0, 4); // Limit to 4 tags
}

// Determine badges from tags and prices
function determineBadges(shopifyProduct: ShopifyProduct): ProductBadge[] {
  const badges: ProductBadge[] = [];
  const lowerTags = shopifyProduct.tags.map((t) => t.toLowerCase());
  
  // Check for sale (compare at price exists and is higher)
  const price = parseFloat(shopifyProduct.priceRange.minVariantPrice.amount);
  const compareAtPrice = parseFloat(
    shopifyProduct.compareAtPriceRange?.minVariantPrice?.amount || "0"
  );
  if (compareAtPrice > price) {
    badges.push("SALE");
  }
  
  // Check tags for badges
  if (lowerTags.includes("new") || lowerTags.includes("new-arrival") || lowerTags.includes("new arrival")) {
    badges.push("NEW");
  }
  if (lowerTags.includes("flagship") || lowerTags.includes("pro")) {
    badges.push("PRO");
  }
  if (lowerTags.includes("popular") || lowerTags.includes("bestseller") || lowerTags.includes("best-seller")) {
    badges.push("POPULAR");
  }
  if (lowerTags.includes("smart") || lowerTags.includes("bluetooth")) {
    badges.push("SMART_TECH");
  }
  
  return badges;
}

// Convert Shopify product to internal Product type
export function shopifyToProduct(shopifyProduct: ShopifyProduct): Product {
  const variant = shopifyProduct.variants.edges[0]?.node;
  const images = shopifyProduct.images.edges.map((edge) => edge.node.url);
  const price = parseFloat(shopifyProduct.priceRange.minVariantPrice.amount) || 0;

  // Handle compare at price
  const compareAtAmount = shopifyProduct.compareAtPriceRange?.minVariantPrice?.amount;
  const originalPrice =
    compareAtAmount && parseFloat(compareAtAmount) > price
      ? parseFloat(compareAtAmount)
      : undefined;

  const brand = vendorToBrand[shopifyProduct.vendor] || shopifyProduct.vendor?.toLowerCase() || "other";
  const category = determineCategory(shopifyProduct);
  const tags = convertTags(shopifyProduct);
  const badges = determineBadges(shopifyProduct);
  const skillLevel = determineSkillLevel(shopifyProduct.tags);
  const isFlagship = shopifyProduct.tags.some((t) =>
    t.toLowerCase() === "flagship" || t.toLowerCase() === "pro"
  );

  // Convert all variants
  const variants = shopifyProduct.variants.edges.map((edge) => {
    const v = edge.node;
    const variantPrice = parseFloat(v.price.amount);
    const variantCompareAt = v.compareAtPrice ? parseFloat(v.compareAtPrice.amount) : undefined;

    return {
      id: v.id,
      title: v.title,
      price: variantPrice,
      compareAtPrice: variantCompareAt && variantCompareAt > variantPrice ? variantCompareAt : undefined,
      available: v.availableForSale,
      image: v.image?.url,
      options: v.selectedOptions || [],
      sku: v.sku || undefined,
    };
  });

  // Extract unique options from variants
  const optionsMap = new Map<string, Set<string>>();
  variants.forEach((v) => {
    v.options.forEach((opt) => {
      if (!optionsMap.has(opt.name)) {
        optionsMap.set(opt.name, new Set());
      }
      optionsMap.get(opt.name)!.add(opt.value);
    });
  });

  const options = Array.from(optionsMap.entries()).map(([name, values]) => ({
    name,
    values: Array.from(values),
  }));

  // Only include options if there are meaningful choices (not just "Default Title")
  const hasMultipleVariants = variants.length > 1 ||
    (variants.length === 1 && variants[0].title !== "Default Title");

  return {
    id: shopifyProduct.id.split("/").pop() || shopifyProduct.id,
    name: shopifyProduct.title,
    slug: shopifyProduct.handle,
    price,
    originalPrice,
    currency: "AED",
    rating: 4.5, // Default rating - could be enhanced with metafields or reviews app
    reviewsCount: 0, // Default - could be enhanced
    image: shopifyProduct.featuredImage?.url || images[0] || "/placeholder.jpg",
    images: images.length > 0 ? images : ["/placeholder.jpg"],
    tags,
    badges,
    category,
    brand,
    inStock: shopifyProduct.availableForSale,
    skillLevel,
    isFlagship,
    description: shopifyProduct.description?.substring(0, 200) || undefined,
    // Store Shopify-specific fields for later use
    shopifyId: shopifyProduct.id,
    shopifyTags: shopifyProduct.tags, // Preserve raw Shopify tags for subcategory filtering
    variantId: variant?.id,
    // Include variants only if there are meaningful options
    variants: hasMultipleVariants ? variants : undefined,
    options: hasMultipleVariants ? options : undefined,
  } as Product & { shopifyId?: string; variantId?: string };
}

// ===== PUBLIC API =====

// Get all products
export async function getProducts(): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetAllProducts();
      return shopifyProducts.map(shopifyToProduct);
    } catch (error) {
      console.error("Failed to fetch from Shopify, using static data:", error);
      return staticProducts;
    }
  }
  return staticProducts;
}

// Get hot deals from "hot-deals" collection
export async function getHotDeals(): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetProductsByCollection("hot-deals");
      if (shopifyProducts.length > 0) {
        return shopifyProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error("Failed to fetch hot deals from Shopify:", error);
    }
  }
  // Fallback: products with compare at price from static data
  return staticProducts.filter((p) => p.originalPrice && p.originalPrice > p.price);
}

// Get new arrivals from "new-arrivals" collection
export async function getNewArrivals(): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetProductsByCollection("new-arrivals");
      if (shopifyProducts.length > 0) {
        return shopifyProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error("Failed to fetch new arrivals from Shopify:", error);
    }
  }
  // Fallback: products with NEW badge from static data
  return staticProducts.filter((p) => p.badges.includes("NEW"));
}

// Get best sellers from "best-sellers" collection
export async function getBestSellers(): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetProductsByCollection("best-sellers");
      if (shopifyProducts.length > 0) {
        return shopifyProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error("Failed to fetch best sellers from Shopify:", error);
    }
  }
  // Fallback: products with high review count from static data
  return staticProducts
    .filter((p) => p.reviewsCount > 100)
    .sort((a, b) => b.reviewsCount - a.reviewsCount);
}

// Get hero products from "hero-featured" collection for homepage hero carousel
export async function getHeroProducts(): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetProductsByCollection("hero-featured");
      if (shopifyProducts.length > 0) {
        return shopifyProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error("Failed to fetch hero products from Shopify:", error);
    }
  }
  // Fallback: flagship products from static data
  return staticProducts.filter((p) => p.isFlagship).slice(0, 3);
}

// Get flagship products
export async function getFlagshipProducts(): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetProductsByTag("flagship");
      if (shopifyProducts.length > 0) {
        return shopifyProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error("Failed to fetch flagship products from Shopify:", error);
    }
  }
  return staticProducts.filter((p) => p.isFlagship);
}

// Get products by category
export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      // Try to get products from a collection matching the category
      const collectionProducts = await shopifyGetProductsByCollection(categorySlug);
      if (collectionProducts.length > 0) {
        return collectionProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error("Failed to fetch category from Shopify:", error);
    }
  }
  return staticProducts.filter((p) => p.category === categorySlug);
}

// Get products by collection handle (for subcategory pages)
export async function getProductsByCollectionHandle(
  collectionHandle: string
): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetProductsByCollection(collectionHandle);
      if (shopifyProducts.length > 0) {
        return shopifyProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error(`Failed to fetch collection "${collectionHandle}" from Shopify:`, error);
    }
  }
  return []; // Return empty to trigger fallback in calling code
}

// Get products by brand
export async function getProductsByBrand(brandSlug: string): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const brandName = Object.entries(vendorToBrand).find(
        ([, slug]) => slug === brandSlug
      )?.[0] || brandSlug;
      const shopifyProducts = await shopifySearchProducts(`vendor:${brandName}`, 100);
      return shopifyProducts.map(shopifyToProduct);
    } catch (error) {
      console.error("Failed to fetch brand products from Shopify:", error);
    }
  }
  return staticProducts.filter((p) => p.brand === brandSlug);
}

// Get products by skill level
export async function getProductsBySkillLevel(
  level: "beginner" | "intermediate" | "competition"
): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifyGetProductsByTag(level);
      if (shopifyProducts.length > 0) {
        return shopifyProducts.map(shopifyToProduct);
      }
    } catch (error) {
      console.error("Failed to fetch skill level products from Shopify:", error);
    }
  }
  return staticProducts.filter((p) => p.skillLevel === level);
}

// Get product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProduct = await shopifyGetProductByHandle(slug);
      if (shopifyProduct) {
        return shopifyToProduct(shopifyProduct);
      }
    } catch (error) {
      console.error("Failed to fetch product from Shopify:", error);
    }
  }
  return staticProducts.find((p) => p.slug === slug) || null;
}

// Search products
export async function searchProductsQuery(query: string): Promise<Product[]> {
  if (isShopifyEnabled()) {
    try {
      const shopifyProducts = await shopifySearchProducts(query, 20);
      return shopifyProducts.map(shopifyToProduct);
    } catch (error) {
      console.error("Failed to search Shopify:", error);
    }
  }
  const lowerQuery = query.toLowerCase();
  return staticProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description?.toLowerCase().includes(lowerQuery) ||
      p.tags.some((t) => t.label.toLowerCase().includes(lowerQuery))
  );
}
