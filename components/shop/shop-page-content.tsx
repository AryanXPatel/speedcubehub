"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import type { Product, Category, Brand } from "@/types";
import type { PriceRange, ShopSearchParams } from "@/types/shop";
import { useShopFilters } from "@/hooks/use-shop-filters";
import {
  getShopProducts,
  hasActiveFilters,
  countActiveFilters,
} from "@/lib/shop-utils";
import { ShopHeader } from "./shop-header";
import { ShopFilters } from "./shop-filters";
import { ShopFiltersMobile } from "./shop-filters-mobile";
import { ShopSortSelect } from "./shop-sort-select";
import { ShopActiveFilters } from "./shop-active-filters";
import { ShopProductGrid } from "./shop-product-grid";
import { ShopPagination } from "./shop-pagination";
import { ShopEmptyState } from "./shop-empty-state";

interface ShopPageContentProps {
  initialProducts: Product[];
  categories: Category[];
  brands: Brand[];
  priceRange: PriceRange;
  initialParams: ShopSearchParams;
  pageTitle?: string;
  pageDescription?: string;
  breadcrumbLabel?: string;
}

export function ShopPageContent({
  initialProducts,
  categories,
  brands,
  priceRange,
  initialParams,
  pageTitle,
  pageDescription,
  breadcrumbLabel,
}: ShopPageContentProps) {
  const t = useTranslations("shop");
  const {
    filterState,
    isPending,
    updateFilters,
    clearFilters,
    setCategory,
    setSkillLevel,
    setPriceRange,
    toggleBrand,
    toggleInStock,
    setSort,
    loadMore,
    removeFilter,
  } = useShopFilters();

  // Apply filters, sort, and pagination
  const { products, total, hasMore } = useMemo(() => {
    return getShopProducts(initialProducts, filterState);
  }, [initialProducts, filterState]);

  const activeFilterCount = countActiveFilters(filterState);
  const showActiveFilters = hasActiveFilters(filterState);

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <ShopHeader
          title={pageTitle}
          description={pageDescription}
          breadcrumbLabel={breadcrumbLabel}
        />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-[280px] shrink-0">
            <ShopFilters
              categories={categories}
              brands={brands}
              priceRange={priceRange}
              filterState={filterState}
              onCategoryChange={setCategory}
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
                <ShopFiltersMobile
                  categories={categories}
                  brands={brands}
                  priceRange={priceRange}
                  filterState={filterState}
                  activeFilterCount={activeFilterCount}
                  onCategoryChange={setCategory}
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
              <ShopActiveFilters
                filterState={filterState}
                categories={categories}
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
