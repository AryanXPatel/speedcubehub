/**
 * Subcategory definitions for navigation filtering
 * Maps URL slugs like /category/3x3-cubes/magnetic to filter criteria
 */

export interface SubcategoryFilters {
  tags?: string[];       // Shopify product tags to match
  vendor?: string;       // Shopify vendor/brand to match
  productType?: string;  // Shopify product type to match
  sizePattern?: string;  // Regex pattern to match in product name (e.g., "4x4")
}

export interface Subcategory {
  slug: string;
  parentCategory: string;
  name: string;
  description?: string;
  filters: SubcategoryFilters;
  /** Optional Shopify collection handle for direct collection queries */
  collectionHandle?: string;
}

export const subcategories: Subcategory[] = [
  // ===== 3x3 Cubes Subcategories =====
  {
    slug: "magnetic",
    parentCategory: "3x3-cubes",
    name: "Magnetic 3x3",
    description: "3x3 speedcubes with magnetic positioning system",
    filters: { tags: ["Magnetic"] },
    collectionHandle: "3x3-magnetic",
  },
  {
    slug: "non-magnetic",
    parentCategory: "3x3-cubes",
    name: "Non-Magnetic 3x3",
    description: "Classic 3x3 speedcubes without magnets",
    filters: { tags: ["Non Magnetic"] },
    collectionHandle: "3x3-non-magnetic",
  },
  {
    slug: "budget",
    parentCategory: "3x3-cubes",
    name: "Budget 3x3",
    description: "Affordable entry-level 3x3 cubes",
    filters: { tags: ["Budget"] },
    collectionHandle: "3x3-budget",
  },
  {
    slug: "competition",
    parentCategory: "3x3-cubes",
    name: "Competition 3x3",
    description: "High-performance cubes for competitive speedcubing",
    filters: { tags: ["Competition", "Flagship", "Pro"] },
    collectionHandle: "3x3-competition",
  },

  // ===== Big Cubes Subcategories =====
  {
    slug: "4x4",
    parentCategory: "big-cubes",
    name: "4x4 Cubes",
    description: "4x4 Rubik's style speedcubes",
    filters: { sizePattern: "4x4", tags: ["4x4"] },
    collectionHandle: "4x4-cubes",
  },
  {
    slug: "5x5",
    parentCategory: "big-cubes",
    name: "5x5 Cubes",
    description: "5x5 Rubik's style speedcubes",
    filters: { sizePattern: "5x5", tags: ["5x5"] },
    collectionHandle: "5x5-cubes",
  },
  {
    slug: "6x6",
    parentCategory: "big-cubes",
    name: "6x6 Cubes",
    description: "6x6 Rubik's style speedcubes",
    filters: { sizePattern: "6x6", tags: ["6x6"] },
    collectionHandle: "6x6-cubes",
  },
  {
    slug: "7x7-plus",
    parentCategory: "big-cubes",
    name: "7x7+ Cubes",
    description: "7x7 and larger puzzles for advanced solvers",
    filters: { sizePattern: "7x7|8x8|9x9|10x10|11x11|12x12|13x13|15x15|21x21", tags: ["7x7", "8x8", "9x9", "10x10", "11x11", "12x12", "13x13", "15x15", "21x21"] },
    collectionHandle: "7x7-cubes",
  },

  // ===== Smart Cubes Subcategories =====
  {
    slug: "gan",
    parentCategory: "smart-cubes",
    name: "GAN Smart Cubes",
    description: "GAN bluetooth-enabled smart cubes with app connectivity",
    filters: { vendor: "GAN", tags: ["Smart Cube", "Bluetooth", "Smart"] },
    collectionHandle: "smart-cubes-gan",
  },
  {
    slug: "moyu",
    parentCategory: "smart-cubes",
    name: "MoYu Smart Cubes",
    description: "MoYu AI and bluetooth smart cubes",
    filters: { vendor: "MoYu", tags: ["Smart Cube", "Bluetooth", "Smart", "AI"] },
    collectionHandle: "smart-cubes-moyu",
  },
  {
    slug: "timers",
    parentCategory: "smart-cubes",
    name: "Smart Timers",
    description: "Bluetooth-enabled cube timers with app connectivity",
    filters: { tags: ["Cube Timer", "Smart Timer", "Smart Cube"] },
    collectionHandle: "smart-timers",
  },

  // ===== Accessories Subcategories =====
  {
    slug: "timers",
    parentCategory: "accessories",
    name: "Timers",
    description: "Competition and practice timers",
    filters: { productType: "Cube Timer", tags: ["Timer", "Cube Timer"] },
    collectionHandle: "timers",
  },
  {
    slug: "lubes",
    parentCategory: "accessories",
    name: "Lubes",
    description: "Cube lubricants for smooth turning",
    filters: { productType: "Lube", tags: ["Lube"] },
    collectionHandle: "accessories-lubes",
  },
  {
    slug: "mats",
    parentCategory: "accessories",
    name: "Mats",
    description: "Cube mats for competitions and practice",
    filters: { productType: "Mat", tags: ["Mat"] },
    collectionHandle: "accessories-mats",
  },
  {
    slug: "bags",
    parentCategory: "accessories",
    name: "Bags & Cases",
    description: "Storage bags and cases for your cubes",
    filters: { tags: ["Bag", "Case", "Cube Bag", "Storage Bag", "Cube Storage"] },
    collectionHandle: "accessories-bags",
  },

  // ===== Puzzles Subcategories =====
  {
    slug: "mirror-cubes",
    parentCategory: "puzzles",
    name: "Mirror Cubes",
    description: "Shape-shifting mirror puzzles",
    filters: { tags: ["Mirror Cube"] },
    collectionHandle: "mirror-cubes",
  },
  {
    slug: "skewb",
    parentCategory: "puzzles",
    name: "Skewb",
    description: "Corner-turning twisty puzzles",
    filters: { tags: ["Skewb"] },
    collectionHandle: "skewb",
  },
  {
    slug: "megaminx",
    parentCategory: "puzzles",
    name: "Megaminx",
    description: "Dodecahedron-shaped puzzles",
    filters: { tags: ["Megaminx"] },
    collectionHandle: "megaminx",
  },
  {
    slug: "pyraminx",
    parentCategory: "puzzles",
    name: "Pyraminx",
    description: "Pyramid-shaped puzzles",
    filters: { tags: ["Pyraminx"] },
    collectionHandle: "pyraminx",
  },
];

/**
 * Get a subcategory by its parent slug and subcategory slug
 */
export function getSubcategory(
  parentSlug: string,
  subSlug: string
): Subcategory | undefined {
  return subcategories.find(
    (s) => s.parentCategory === parentSlug && s.slug === subSlug
  );
}

/**
 * Get all subcategories for a parent category
 */
export function getSubcategoriesForParent(parentSlug: string): Subcategory[] {
  return subcategories.filter((s) => s.parentCategory === parentSlug);
}

/**
 * Get all subcategory slug combinations for static params generation
 */
export function getAllSubcategorySlugs(): { slug: string; subslug: string }[] {
  return subcategories.map((s) => ({
    slug: s.parentCategory,
    subslug: s.slug,
  }));
}

/**
 * Check if a subcategory exists for the given parent and sub slug
 */
export function isValidSubcategory(parentSlug: string, subSlug: string): boolean {
  return subcategories.some(
    (s) => s.parentCategory === parentSlug && s.slug === subSlug
  );
}
