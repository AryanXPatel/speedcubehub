import type { Product } from "@/types";
import type {
  ShopFilters,
  SortOption,
  PaginatedProducts,
  PriceRange,
  FilterState,
  ShopSearchParams,
} from "@/types/shop";

// Normalize Unicode multiplication sign (×) to ASCII "x" for tag comparison
// Shopify collections may use "7×7" while CSV/filters use "7x7"
function normalizeMultiplicationSign(str: string): string {
  return str.replace(/×/g, "x");
}

/**
 * Default filter state
 */
export const defaultFilterState: FilterState = {
  category: null,
  brands: [],
  skill: null,
  minPrice: null,
  maxPrice: null,
  inStock: false,
  sort: "bestselling",
  page: 1,
};

/**
 * Parse URL search params into FilterState
 */
export function parseSearchParams(params: ShopSearchParams): FilterState {
  return {
    category: params.category || null,
    brands: params.brand ? params.brand.split(",").filter(Boolean) : [],
    skill: (params.skill as FilterState["skill"]) || null,
    minPrice: params.minPrice ? parseFloat(params.minPrice) : null,
    maxPrice: params.maxPrice ? parseFloat(params.maxPrice) : null,
    inStock: params.inStock === "true",
    sort: (params.sort as SortOption) || "bestselling",
    page: params.page ? parseInt(params.page, 10) : 1,
  };
}

/**
 * Convert FilterState to URL search params
 */
export function filterStateToSearchParams(
  state: Partial<FilterState>
): URLSearchParams {
  const params = new URLSearchParams();

  if (state.category) params.set("category", state.category);
  if (state.brands?.length) params.set("brand", state.brands.join(","));
  if (state.minPrice !== null && state.minPrice !== undefined)
    params.set("minPrice", state.minPrice.toString());
  if (state.maxPrice !== null && state.maxPrice !== undefined)
    params.set("maxPrice", state.maxPrice.toString());
  if (state.inStock) params.set("inStock", "true");
  if (state.sort && state.sort !== "bestselling") params.set("sort", state.sort);
  if (state.page && state.page > 1) params.set("page", state.page.toString());

  return params;
}

/**
 * Filter products based on ShopFilters
 */
export function filterProducts(
  products: Product[],
  filters: ShopFilters
): Product[] {
  return products.filter((product) => {
    // Category filter
    if (filters.category && product.category !== filters.category) {
      return false;
    }

    // Brand filter (multi-select)
    if (filters.brands?.length && !filters.brands.includes(product.brand)) {
      return false;
    }

    // Price range filter
    if (
      filters.minPrice !== undefined &&
      filters.minPrice !== null &&
      product.price < filters.minPrice
    ) {
      return false;
    }
    if (
      filters.maxPrice !== undefined &&
      filters.maxPrice !== null &&
      product.price > filters.maxPrice
    ) {
      return false;
    }

    // In stock filter
    if (filters.inStock && !product.inStock) {
      return false;
    }

    // ===== SUBCATEGORY FILTERS =====

    // Tag filter (check if product has ANY of the specified tags)
    // Checks both ProductTags (display tags) and raw Shopify tags (for filtering)
    // Normalizes Unicode multiplication sign (×) to ASCII "x" for consistent matching
    if (filters.tags?.length) {
      const productTagLabels = product.tags.map((t) =>
        normalizeMultiplicationSign(t.label.toLowerCase())
      );
      const shopifyTags = (product.shopifyTags || []).map((t) =>
        normalizeMultiplicationSign(t.toLowerCase())
      );
      const allTags = [...productTagLabels, ...shopifyTags];

      const hasMatchingTag = filters.tags.some((tag) =>
        allTags.includes(normalizeMultiplicationSign(tag.toLowerCase()))
      );
      if (!hasMatchingTag) return false;
    }

    // Vendor/brand filter (exact match on brand field)
    if (filters.vendor) {
      const vendorLower = filters.vendor.toLowerCase();
      if (product.brand.toLowerCase() !== vendorLower) {
        return false;
      }
    }

    // Product type filter (check in product name or tags)
    if (filters.productType) {
      const typeLower = filters.productType.toLowerCase();
      const nameMatch = product.name.toLowerCase().includes(typeLower);
      const tagMatch = product.tags.some((t) =>
        t.label.toLowerCase().includes(typeLower)
      );
      if (!nameMatch && !tagMatch) return false;
    }

    // Size pattern filter (regex match on product name for cubes like 4x4, 5x5)
    // Normalizes Unicode multiplication sign (×) to ASCII "x" for consistent matching
    if (filters.sizePattern) {
      try {
        const regex = new RegExp(filters.sizePattern, "i");
        const normalizedName = normalizeMultiplicationSign(product.name);
        if (!regex.test(normalizedName)) {
          return false;
        }
      } catch {
        // Invalid regex, skip this filter
        console.warn("Invalid sizePattern regex:", filters.sizePattern);
      }
    }

    return true;
  });
}

/**
 * Sort products based on SortOption
 */
export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const sorted = [...products];

  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "newest":
      // Products with NEW badge come first, then by reviewsCount (newer products have fewer reviews)
      return sorted.sort((a, b) => {
        const aIsNew = a.badges.includes("NEW") ? 1 : 0;
        const bIsNew = b.badges.includes("NEW") ? 1 : 0;
        if (bIsNew !== aIsNew) return bIsNew - aIsNew;
        return a.reviewsCount - b.reviewsCount;
      });
    case "bestselling":
    default:
      // Sort by review count (more reviews = more sales)
      return sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);
  }
}

/**
 * Paginate products with "Load More" pattern
 * Returns all products up to the current page
 */
export function paginateProducts(
  products: Product[],
  page: number,
  perPage: number = 12
): PaginatedProducts<Product> {
  const end = page * perPage;

  return {
    products: products.slice(0, end),
    total: products.length,
    page,
    perPage,
    hasMore: end < products.length,
  };
}

/**
 * Get price range from product list
 */
export function getPriceRange(products: Product[]): PriceRange {
  if (products.length === 0) {
    return { min: 0, max: 500 };
  }

  const prices = products.map((p) => p.price);
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}

/**
 * Check if any filters are active (for showing "Clear All" button)
 */
export function hasActiveFilters(state: FilterState): boolean {
  return (
    !!state.category ||
    state.brands.length > 0 ||
    state.minPrice !== null ||
    state.maxPrice !== null ||
    state.inStock
  );
}

/**
 * Count active filters (for mobile filter button badge)
 */
export function countActiveFilters(state: FilterState): number {
  let count = 0;
  if (state.category) count++;
  count += state.brands.length;
  if (state.minPrice !== null || state.maxPrice !== null) count++;
  if (state.inStock) count++;
  return count;
}

/**
 * Get shop products with filtering, sorting, and pagination applied
 */
export function getShopProducts(
  products: Product[],
  filterState: FilterState
): PaginatedProducts<Product> {
  // Convert FilterState to ShopFilters
  const filters: ShopFilters = {
    category: filterState.category || undefined,
    brands: filterState.brands.length > 0 ? filterState.brands : undefined,
    minPrice: filterState.minPrice ?? undefined,
    maxPrice: filterState.maxPrice ?? undefined,
    inStock: filterState.inStock || undefined,
  };

  // Apply filters
  const filtered = filterProducts(products, filters);

  // Apply sorting
  const sorted = sortProducts(filtered, filterState.sort);

  // Apply pagination
  return paginateProducts(sorted, filterState.page);
}

/**
 * Get category products with filtering, sorting, and pagination applied
 * Category filter is forced to the provided slug
 */
export function getCategoryProducts(
  products: Product[],
  filterState: FilterState,
  categorySlug: string
): PaginatedProducts<Product> {
  // Force category filter to the provided slug
  const forcedState: FilterState = {
    ...filterState,
    category: categorySlug,
  };
  return getShopProducts(products, forcedState);
}

/**
 * Get products from a collection with filtering, sorting, and pagination applied
 * Does NOT force category filter - the collection IS the filter
 */
export function getCollectionProducts(
  products: Product[],
  filterState: FilterState
): PaginatedProducts<Product> {
  // Don't force category - the collection already defines which products belong
  const stateWithoutCategory: FilterState = {
    ...filterState,
    category: null,
  };
  return getShopProducts(products, stateWithoutCategory);
}

/**
 * Check if any filters are active for category page
 * (excludes category since it's fixed)
 */
export function hasActiveCategoryFilters(state: FilterState): boolean {
  return (
    state.brands.length > 0 ||
    state.minPrice !== null ||
    state.maxPrice !== null ||
    state.inStock
  );
}

/**
 * Count active filters for category page
 * (excludes category since it's fixed)
 */
export function countActiveCategoryFilters(state: FilterState): number {
  let count = 0;
  count += state.brands.length;
  if (state.minPrice !== null || state.maxPrice !== null) count++;
  if (state.inStock) count++;
  return count;
}
