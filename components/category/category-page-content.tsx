"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import type { Product, Category, Brand } from "@/types";
import type { PriceRange, ShopSearchParams } from "@/types/shop";
import type { Subcategory } from "@/data/subcategories";
import { useCategoryFilters } from "@/hooks/use-category-filters";
import {
  getCategoryProducts,
  hasActiveCategoryFilters,
  countActiveCategoryFilters,
} from "@/lib/shop-utils";
import { categoryHasSkillLevels } from "@/data/categories";
import { CategoryHeader } from "./category-header";
import { CategoryFilters } from "./category-filters";
import { CategoryFiltersMobile } from "./category-filters-mobile";
import { CategoryActiveFilters } from "./category-active-filters";
import { ShopSortSelect } from "@/components/shop/shop-sort-select";
import { ShopProductGrid } from "@/components/shop/shop-product-grid";
import { ShopPagination } from "@/components/shop/shop-pagination";
import { ShopEmptyState } from "@/components/shop/shop-empty-state";

interface CategoryPageContentProps {
  category: Category;
  subcategory?: Subcategory; // Optional subcategory for nested routes
  initialProducts: Product[];
  brands: Brand[];
  priceRange: PriceRange;
  initialParams: ShopSearchParams;
}

export function CategoryPageContent({
  category,
  subcategory,
  initialProducts,
  brands,
  priceRange,
  initialParams,
}: CategoryPageContentProps) {
  const t = useTranslations("category");
  const {
    filterState,
    isPending,
    updateFilters,
    clearFilters,
    setSkillLevel,
    setPriceRange,
    toggleBrand,
    toggleInStock,
    setSort,
    loadMore,
    removeFilter,
  } = useCategoryFilters(category.slug);

  // Check if this category should show skill filter
  const showSkillFilter = categoryHasSkillLevels(category.slug);

  // Apply filters, sort, and pagination
  const { products, total, hasMore } = useMemo(() => {
    return getCategoryProducts(initialProducts, filterState, category.slug);
  }, [initialProducts, filterState, category.slug]);

  const activeFilterCount = countActiveCategoryFilters(filterState);
  const showActiveFilters = hasActiveCategoryFilters(filterState);

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <CategoryHeader category={category} subcategory={subcategory} productCount={total} />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-[280px] shrink-0">
            <CategoryFilters
              brands={brands}
              priceRange={priceRange}
              filterState={filterState}
              showSkillFilter={showSkillFilter}
              onBrandToggle={toggleBrand}
              onSkillChange={setSkillLevel}
              onPriceChange={setPriceRange}
              onInStockToggle={toggleInStock}
              onClearFilters={clearFilters}
            />
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Top Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <CategoryFiltersMobile
                  brands={brands}
                  priceRange={priceRange}
                  filterState={filterState}
                  activeFilterCount={activeFilterCount}
                  showSkillFilter={showSkillFilter}
                  onBrandToggle={toggleBrand}
                  onSkillChange={setSkillLevel}
                  onPriceChange={setPriceRange}
                  onInStockToggle={toggleInStock}
                  onClearFilters={clearFilters}
                />

                {/* Results Count */}
                <p className="text-sm text-[var(--neutral-600)]">
                  {t("resultsCount", { count: products.length, total })}
                </p>
              </div>

              {/* Sort Dropdown */}
              <ShopSortSelect value={filterState.sort} onChange={setSort} />
            </div>

            {/* Active Filter Chips */}
            {showActiveFilters && (
              <CategoryActiveFilters
                filterState={filterState}
                brands={brands}
                onRemoveFilter={removeFilter}
                onClearAll={clearFilters}
              />
            )}

            {/* Product Grid or Empty State */}
            {products.length > 0 ? (
              <>
                <ShopProductGrid products={products} isPending={isPending} />

                {/* Load More */}
                {hasMore && (
                  <ShopPagination
                    onLoadMore={loadMore}
                    isPending={isPending}
                    currentCount={products.length}
                    total={total}
                  />
                )}
              </>
            ) : (
              <ShopEmptyState onClearFilters={clearFilters} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
