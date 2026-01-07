import type { Category } from "@/types";

// Placeholder cube images from Unsplash
const cubeImg1 = "https://images.unsplash.com/photo-1577401239170-897942555fb3?w=600&q=80";
const cubeImg2 = "https://images.unsplash.com/photo-1591991731833-b4807cf7ef94?w=600&q=80";
const cubeImg3 = "https://images.unsplash.com/photo-1587837073080-448bc6a2329b?w=600&q=80";

export const categories: Category[] = [
  {
    id: "3x3-cubes",
    name: "3x3 Cubes",
    slug: "3x3-cubes",
    icon: "GridIcon",
    image: cubeImg1,
    productCount: 45,
    description: "Classic speedcubes for beginners to pros",
  },
  {
    id: "big-cubes",
    name: "Big Cubes",
    slug: "big-cubes",
    icon: "CubeIcon",
    image: cubeImg2,
    productCount: 28,
    description: "4x4, 5x5, 6x6, 7x7 and beyond",
  },
  {
    id: "smart-cubes",
    name: "Smart Cubes",
    slug: "smart-cubes",
    icon: "WifiIcon",
    image: cubeImg3,
    productCount: 12,
    description: "Bluetooth-enabled cubes with app connectivity",
  },
  {
    id: "accessories",
    name: "Accessories",
    slug: "accessories",
    icon: "RepairIcon",
    image: cubeImg1,
    productCount: 35,
    description: "Lubes, timers, mats, and more",
  },
  {
    id: "bundles",
    name: "Bundles",
    slug: "bundles",
    icon: "PackageIcon",
    image: cubeImg2,
    productCount: 8,
    description: "Value packs and gift sets",
  },
  {
    id: "2x2-cubes",
    name: "2x2 Cubes",
    slug: "2x2-cubes",
    icon: "GridIcon",
    image: cubeImg3,
    productCount: 18,
    description: "Pocket cubes for quick solves",
  },
  {
    id: "puzzles",
    name: "Puzzles",
    slug: "puzzles",
    icon: "PuzzleIcon",
    image: cubeImg1,
    productCount: 59,
    description: "Non-cube twisty puzzles",
  },
];

/**
 * Get a category by its slug
 */
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/**
 * Get all category slugs for static params generation
 */
export function getAllCategorySlugs(): string[] {
  return categories.map((c) => c.slug);
}

/**
 * Check if a category should show skill level filter
 * Cube categories have skill levels; accessories/bundles do not
 */
export function categoryHasSkillLevels(categorySlug: string): boolean {
  const categoriesWithSkills = [
    "3x3-cubes",
    "big-cubes",
    "smart-cubes",
    "2x2-cubes",
  ];
  return categoriesWithSkills.includes(categorySlug);
}
