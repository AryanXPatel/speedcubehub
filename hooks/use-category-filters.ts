"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useCallback, useMemo, useTransition } from "react";
import type { FilterState, SortOption } from "@/types/shop";
import {
  defaultFilterState,
  parseSearchParams,
  filterStateToSearchParams,
} from "@/lib/shop-utils";

/**
 * Hook for managing filters on category pages
 * Similar to useShopFilters but with a fixed category
 * Category cannot be changed - it's determined by the route
 */
export function useCategoryFilters(categorySlug: string) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Parse current URL params into FilterState
  // Category is always forced to the provided slug
  const filterState: FilterState = useMemo(() => {
    const params: Record<string, string | undefined> = {};
    searchParams.forEach((value, key) => {
      params[key] = value;
    });
    const parsed = parseSearchParams(params);
    // Force category to the provided slug
    return { ...parsed, category: categorySlug };
  }, [searchParams, categorySlug]);

  // Update filters and navigate
  const updateFilters = useCallback(
    (updates: Partial<FilterState>, resetPage = true) => {
      // Remove category from updates - it's fixed
      const { category: _, ...safeUpdates } = updates;
      const newState = { ...filterState, ...safeUpdates };

      // Reset to page 1 when filters change (unless updating page itself)
      if (resetPage && !("page" in updates)) {
        newState.page = 1;
      }

      // Don't include category in URL params (it's in the route)
      const paramsState = { ...newState, category: null };
      const params = filterStateToSearchParams(paramsState);
      const queryString = params.toString();
      const newUrl = queryString ? `${pathname}?${queryString}` : pathname;

      startTransition(() => {
        router.push(newUrl, { scroll: false });
      });
    },
    [filterState, pathname, router]
  );

  // Toggle a brand in the brands array
  const toggleBrand = useCallback(
    (brand: string) => {
      const newBrands = filterState.brands.includes(brand)
        ? filterState.brands.filter((b) => b !== brand)
        : [...filterState.brands, brand];
      updateFilters({ brands: newBrands });
    },
    [filterState.brands, updateFilters]
  );

  // Set skill level
  const setSkillLevel = useCallback(
    (skill: FilterState["skill"]) => {
      updateFilters({ skill });
    },
    [updateFilters]
  );

  // Set price range
  const setPriceRange = useCallback(
    (minPrice: number | null, maxPrice: number | null) => {
      updateFilters({ minPrice, maxPrice });
    },
    [updateFilters]
  );

  // Toggle in stock filter
  const toggleInStock = useCallback(() => {
    updateFilters({ inStock: !filterState.inStock });
  }, [filterState.inStock, updateFilters]);

  // Set sort option
  const setSort = useCallback(
    (sort: SortOption) => {
      updateFilters({ sort }, false); // Don't reset page when sorting
    },
    [updateFilters]
  );

  // Load more products (increment page)
  const loadMore = useCallback(() => {
    updateFilters({ page: filterState.page + 1 }, false);
  }, [filterState.page, updateFilters]);

  // Clear all filters (except category)
  const clearFilters = useCallback(() => {
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  }, [pathname, router]);

  // Remove a specific filter
  const removeFilter = useCallback(
    (key: keyof FilterState, value?: string) => {
      // Don't allow removing category
      if (key === "category") return;

      if (key === "brands" && value) {
        // Remove specific brand
        const newBrands = filterState.brands.filter((b) => b !== value);
        updateFilters({ brands: newBrands });
      } else if (key === "minPrice" || key === "maxPrice") {
        // Clear price range
        updateFilters({ minPrice: null, maxPrice: null });
      } else {
        // Clear single filter
        updateFilters({ [key]: defaultFilterState[key] });
      }
    },
    [filterState.brands, updateFilters]
  );

  return {
    // Current state
    filterState,
    isPending,

    // Bulk updates
    updateFilters,
    clearFilters,

    // Individual filter setters (no setCategory!)
    setSkillLevel,
    setPriceRange,
    toggleBrand,
    toggleInStock,
    setSort,

    // Pagination
    loadMore,

    // Remove specific filter (for active filter chips)
    removeFilter,
  };
}
