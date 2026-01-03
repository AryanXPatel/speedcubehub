"use client";

import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { FilterState } from "@/types/shop";
import type { Category, Brand } from "@/types";
import { cn } from "@/lib/utils";

interface ShopActiveFiltersProps {
  filterState: FilterState;
  categories: Category[];
  brands: Brand[];
  onRemoveFilter: (key: keyof FilterState, value?: string) => void;
  onClearAll: () => void;
}

export function ShopActiveFilters({
  filterState,
  categories,
  brands,
  onRemoveFilter,
  onClearAll,
}: ShopActiveFiltersProps) {
  const t = useTranslations("shop");
  const tSkill = useTranslations("shop.skillLevels");

  // Build list of active filter chips
  const chips: Array<{
    key: keyof FilterState;
    label: string;
    value?: string;
  }> = [];

  // Category
  if (filterState.category) {
    const category = categories.find((c) => c.slug === filterState.category);
    if (category) {
      chips.push({
        key: "category",
        label: category.name,
      });
    }
  }

  // Brands (multiple)
  filterState.brands.forEach((brandSlug) => {
    const brand = brands.find((b) => b.slug === brandSlug);
    if (brand) {
      chips.push({
        key: "brands",
        label: brand.name,
        value: brandSlug,
      });
    }
  });

  // Skill level
  if (filterState.skill) {
    chips.push({
      key: "skill",
      label: tSkill(filterState.skill),
    });
  }

  // Price range
  if (filterState.minPrice !== null || filterState.maxPrice !== null) {
    const min = filterState.minPrice ?? 0;
    const max = filterState.maxPrice ?? "...";
    chips.push({
      key: "minPrice",
      label: `${t("priceRange.currency")} ${min} - ${max}`,
    });
  }

  // In stock
  if (filterState.inStock) {
    chips.push({
      key: "inStock",
      label: t("availability.inStock"),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      <span className="text-sm text-[var(--neutral-600)] me-1">
        {t("activeFilters")}:
      </span>

      {chips.map((chip, index) => (
        <Badge
          key={`${chip.key}-${chip.value || index}`}
          variant="secondary"
          className={cn(
            "gap-1.5 pe-1.5 h-7",
            "bg-[var(--neutral-100)]",
            "text-[var(--neutral-700)]",
            "hover:bg-[var(--neutral-200)]",
            "transition-colors duration-150"
          )}
        >
          <span className="text-xs">{chip.label}</span>
          <button
            onClick={() => onRemoveFilter(chip.key, chip.value)}
            className={cn(
              "p-0.5 rounded-full",
              "hover:bg-[var(--neutral-300)]",
              "transition-colors duration-150"
            )}
            aria-label={`Remove ${chip.label} filter`}
          >
            <HugeiconsIcon
              icon={Cancel01Icon}
              className="w-3 h-3"
              strokeWidth={2}
            />
          </button>
        </Badge>
      ))}

      {chips.length > 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-xs text-[var(--neutral-600)] hover:text-[var(--neutral-900)] h-7 px-2"
        >
          {t("clearAll")}
        </Button>
      )}
    </div>
  );
}
