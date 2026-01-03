"use client";

import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { FilterIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FilterState, PriceRange } from "@/types/shop";
import type { Category, Brand } from "@/types";
import { PriceRangeInput } from "./price-range-input";
import { hasActiveFilters } from "@/lib/shop-utils";

interface ShopFiltersProps {
  categories: Category[];
  brands: Brand[];
  priceRange: PriceRange;
  filterState: FilterState;
  onCategoryChange: (category: string | null) => void;
  onBrandToggle: (brand: string) => void;
  onSkillChange: (skill: FilterState["skill"]) => void;
  onPriceChange: (min: number | null, max: number | null) => void;
  onInStockToggle: () => void;
  onClearFilters: () => void;
}

export function ShopFilters({
  categories,
  brands,
  priceRange,
  filterState,
  onCategoryChange,
  onBrandToggle,
  onSkillChange,
  onPriceChange,
  onInStockToggle,
  onClearFilters,
}: ShopFiltersProps) {
  const t = useTranslations("shop");
  const tSkill = useTranslations("shop.skillLevels");

  const skillLevels: FilterState["skill"][] = [
    "beginner",
    "intermediate",
    "competition",
  ];

  const showClearButton = hasActiveFilters(filterState);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HugeiconsIcon
            icon={FilterIcon}
            className="w-5 h-5 text-[var(--neutral-600)]"
            strokeWidth={2}
          />
          <h2 className="font-display font-semibold text-[var(--neutral-900)]">
            {t("filters")}
          </h2>
        </div>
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
        {/* Checkbox/Radio indicator */}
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
