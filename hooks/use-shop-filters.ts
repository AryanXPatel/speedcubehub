"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useCallback, useMemo, useTransition } from "react";
import type { FilterState, SortOption } from "@/types/shop";
import {
  defaultFilterState,
  parseSearchParams,
  filterStateToSearchParams,
} from "@/lib/shop-utils";

export function useShopFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Parse current URL params into FilterState
  const filterState: FilterState = useMemo(() => {
    const params: Record<string, string | undefined> = {};
    searchParams.forEach((value, key) => {
      params[key] = value;
    });
    return parseSearchParams(params);
  }, [searchParams]);

  // Update filters and navigate
  const updateFilters = useCallback(
    (updates: Partial<FilterState>, resetPage = true) => {
      const newState = { ...filterState, ...updates };

      // Reset to page 1 when filters change (unless updating page itself)
      if (resetPage && !("page" in updates)) {
        newState.page = 1;
      }

      const params = filterStateToSearchParams(newState);
      const queryString = params.toString();
      const newUrl = queryString ? `${pathname}?${queryString}` : pathname;

      startTransition(() => {
        router.push(newUrl, { scroll: false });
      });
    },
    [filterState, pathname, router]
  );

  // Set a single filter value
  const setFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      updateFilters({ [key]: value });
    },
    [updateFilters]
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

  // Set category
  const setCategory = useCallback(
    (category: string | null) => {
      updateFilters({ category });
    },
    [updateFilters]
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

  // Clear all filters
  const clearFilters = useCallback(() => {
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  }, [pathname, router]);

  // Remove a specific filter
  const removeFilter = useCallback(
    (key: keyof FilterState, value?: string) => {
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

    // Individual filter setters
    setFilter,
    setCategory,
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
