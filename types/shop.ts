// Shop Filter Types
export type SkillLevel = "beginner" | "intermediate" | "competition";

export interface ShopFilters {
  category?: string;
  brands?: string[];
  skill?: "beginner" | "intermediate" | "competition";
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  // Subcategory filters
  tags?: string[];        // Filter by product tags (e.g., "Magnetic", "Smart Cube")
  vendor?: string;        // Filter by Shopify vendor/brand
  productType?: string;   // Filter by Shopify product type
  sizePattern?: string;   // Regex pattern to match in product name (e.g., "4x4|5x5")
}

// Sort Options
export type SortOption =
  | "bestselling"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "newest";

// URL Search Params for Shop Page
export interface ShopSearchParams {
  category?: string;
  brand?: string; // comma-separated brand slugs
  skill?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
  sort?: string;
  page?: string;
}

// Parsed filter state (used in components)
export interface FilterState {
  category: string | null;
  brands: string[];
  skill: "beginner" | "intermediate" | "competition" | null;
  minPrice: number | null;
  maxPrice: number | null;
  inStock: boolean;
  sort: SortOption;
  page: number;
}

// Pagination result
export interface PaginatedProducts<T> {
  products: T[];
  total: number;
  page: number;
  perPage: number;
  hasMore: boolean;
}

// Price range for filter slider
export interface PriceRange {
  min: number;
  max: number;
}

// Active filter chip (for display)
export interface ActiveFilter {
  key: string;
  label: string;
  value: string;
  onRemove: () => void;
}
