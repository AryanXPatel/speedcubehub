"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { FilterIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { FilterState, PriceRange } from "@/types/shop";
import type { Category, Brand } from "@/types";
import { PriceRangeInput } from "./price-range-input";
import { hasActiveFilters } from "@/lib/shop-utils";

interface ShopFiltersMobileProps {
  categories: Category[];
  brands: Brand[];
  priceRange: PriceRange;
  filterState: FilterState;
  activeFilterCount: number;
  onCategoryChange: (category: string | null) => void;
  onBrandToggle: (brand: string) => void;
  onSkillChange: (skill: FilterState["skill"]) => void;
  onPriceChange: (min: number | null, max: number | null) => void;
  onInStockToggle: () => void;
  onClearFilters: () => void;
}

export function ShopFiltersMobile({
  categories,
  brands,
  priceRange,
  filterState,
  activeFilterCount,
  onCategoryChange,
  onBrandToggle,
  onSkillChange,
  onPriceChange,
  onInStockToggle,
  onClearFilters,
}: ShopFiltersMobileProps) {
  const t = useTranslations("shop");
  const tSkill = useTranslations("shop.skillLevels");
  const [open, setOpen] = useState(false);

  const skillLevels: FilterState["skill"][] = [
    "beginner",
    "intermediate",
    "competition",
  ];

  const showClearButton = hasActiveFilters(filterState);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className={cn(
              "lg:hidden gap-2",
              "border-[var(--neutral-200)]",
              "text-[var(--neutral-700)]"
            )}
          />
        }
      >
        <HugeiconsIcon icon={FilterIcon} className="w-4 h-4" strokeWidth={2} />
        <span>{t("filters")}</span>
        {activeFilterCount > 0 && (
          <Badge
            className={cn(
              "h-5 min-w-5 px-1.5",
              "bg-[var(--brand-600)] text-white",
              "text-[10px] font-semibold"
            )}
          >
            {activeFilterCount}
          </Badge>
        )}
      </SheetTrigger>

      <SheetContent side="left" className="w-[320px] p-0 flex flex-col" showCloseButton={false}>
        <SheetHeader className="px-4 py-4 border-b border-[var(--neutral-200)]">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-lg">
              {t("filters")}
            </SheetTitle>
            {showClearButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="text-xs text-[var(--neutral-600)] hover:text-[var(--neutral-900)] h-7 px-2"
              >
                {t("clearAll")}
              </Button>
            )}
          </div>
        </SheetHeader>

        {/* Scrollable filter content */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {/* Category Filter */}
          <FilterSection title={t("filterSections.category")}>
            <div className="space-y-1">
              <FilterOption
                label={t("allCategories")}
                checked={!filterState.category}
                onChange={() => onCategoryChange(null)}
              />
              {categories.map((category) => (
                <FilterOption
                  key={category.id}
                  label={category.name}
                  checked={filterState.category === category.slug}
                  onChange={() => onCategoryChange(category.slug)}
                  count={category.productCount}
                />
              ))}
            </div>
          </FilterSection>

          {/* Brand Filter */}
          <FilterSection title={t("filterSections.brand")}>
            <div className="space-y-1">
              {brands.map((brand) => (
                <FilterOption
                  key={brand.id}
                  label={brand.name}
                  checked={filterState.brands.includes(brand.slug)}
                  onChange={() => onBrandToggle(brand.slug)}
                  isCheckbox
                />
              ))}
            </div>
          </FilterSection>

          {/* Price Range */}
          <FilterSection title={t("filterSections.priceRange")}>
            <PriceRangeInput
              priceRange={priceRange}
              minValue={filterState.minPrice}
              maxValue={filterState.maxPrice}
              onChange={onPriceChange}
            />
          </FilterSection>

          {/* Skill Level */}
          <FilterSection title={t("filterSections.skillLevel")}>
            <div className="space-y-1">
              <FilterOption
                label={t("allSkillLevels")}
                checked={!filterState.skill}
                onChange={() => onSkillChange(null)}
              />
              {skillLevels.map((skill) => (
                <FilterOption
                  key={skill}
                  label={tSkill(skill!)}
                  checked={filterState.skill === skill}
                  onChange={() => onSkillChange(skill)}
                />
              ))}
            </div>
          </FilterSection>

          {/* Availability */}
          <FilterSection title={t("filterSections.availability")}>
            <FilterOption
              label={t("availability.inStock")}
              checked={filterState.inStock}
              onChange={onInStockToggle}
              isCheckbox
            />
          </FilterSection>
        </div>

        {/* Footer with apply button */}
        <SheetFooter className="px-4 py-4 border-t border-[var(--neutral-200)]">
          <Button
            onClick={() => setOpen(false)}
            className={cn(
              "w-full",
              "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
              "text-white font-medium"
            )}
          >
            {t("applyFilters")}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

// Section wrapper
function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-[var(--neutral-700)]">{title}</h3>
      {children}
    </div>
  );
}

// Individual filter option
function FilterOption({
  label,
  checked,
  onChange,
  count,
  isCheckbox,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  count?: number;
  isCheckbox?: boolean;
}) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "w-full flex items-center justify-between",
        "px-3 py-2 rounded-lg text-sm",
        "transition-colors duration-150",
        checked
          ? "bg-[var(--brand-50)] text-[var(--brand-700)] font-medium"
          : "hover:bg-[var(--neutral-50)] text-[var(--neutral-700)]"
      )}
    >
      <div className="flex items-center gap-2.5">
        <div
          className={cn(
            "w-4 h-4 rounded border-2 flex items-center justify-center shrink-0",
            "transition-colors duration-150",
            isCheckbox ? "rounded" : "rounded-full",
            checked
              ? "bg-[var(--brand-600)] border-[var(--brand-600)]"
              : "border-[var(--neutral-300)]"
          )}
        >
          {checked && (
            <svg
              className="w-2.5 h-2.5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              {isCheckbox ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              ) : (
                <circle cx="12" cy="12" r="6" fill="currentColor" />
              )}
            </svg>
          )}
        </div>
        <span>{label}</span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-[var(--neutral-500)]">{count}</span>
      )}
    </button>
  );
}
