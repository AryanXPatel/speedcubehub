"use client";

import { useTranslations } from "next-intl";
import type { SortOption } from "@/types/shop";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ShopSortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const sortOptions: SortOption[] = [
  "bestselling",
  "price-asc",
  "price-desc",
  "rating",
  "newest",
];

export function ShopSortSelect({ value, onChange }: ShopSortSelectProps) {
  const t = useTranslations("shop");

  const getSortLabel = (option: SortOption) => {
    const labels: Record<SortOption, string> = {
      bestselling: t("sortOptions.bestselling"),
      "price-asc": t("sortOptions.priceAsc"),
      "price-desc": t("sortOptions.priceDesc"),
      rating: t("sortOptions.rating"),
      newest: t("sortOptions.newest"),
    };
    return labels[option];
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-[var(--neutral-600)] hidden sm:inline">
        {t("sortBy")}:
      </span>
      <Select value={value} onValueChange={(v) => onChange(v as SortOption)}>
        <SelectTrigger className="w-[180px]">
          <SelectValue>{getSortLabel(value)}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((option) => (
            <SelectItem key={option} value={option}>
              {getSortLabel(option)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
