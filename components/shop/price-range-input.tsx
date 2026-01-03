"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { PriceRange } from "@/types/shop";

interface PriceRangeInputProps {
  priceRange: PriceRange;
  minValue: number | null;
  maxValue: number | null;
  onChange: (min: number | null, max: number | null) => void;
}

export function PriceRangeInput({
  priceRange,
  minValue,
  maxValue,
  onChange,
}: PriceRangeInputProps) {
  const t = useTranslations("shop.priceRange");

  // Local state for inputs
  const [localMin, setLocalMin] = useState(minValue?.toString() || "");
  const [localMax, setLocalMax] = useState(maxValue?.toString() || "");

  // Sync local state with props
  useEffect(() => {
    setLocalMin(minValue?.toString() || "");
  }, [minValue]);

  useEffect(() => {
    setLocalMax(maxValue?.toString() || "");
  }, [maxValue]);

  // Handle blur (apply changes)
  const handleBlur = () => {
    const min = localMin ? parseFloat(localMin) : null;
    const max = localMax ? parseFloat(localMax) : null;

    // Validate
    const validMin = min !== null && !isNaN(min) && min >= 0 ? min : null;
    const validMax = max !== null && !isNaN(max) && max >= 0 ? max : null;

    onChange(validMin, validMax);
  };

  // Handle Enter key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleBlur();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        {/* Min input */}
        <div className="flex-1">
          <label className="sr-only">{t("min")}</label>
          <div className="relative">
            <span className="absolute start-3 top-1/2 -translate-y-1/2 text-xs text-[var(--neutral-500)]">
              {t("currency")}
            </span>
            <Input
              type="number"
              placeholder={t("min")}
              value={localMin}
              onChange={(e) => setLocalMin(e.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              min={0}
              max={priceRange.max}
              className={cn(
                "ps-12 h-9 text-sm",
                "[appearance:textfield]",
                "[&::-webkit-outer-spin-button]:appearance-none",
                "[&::-webkit-inner-spin-button]:appearance-none"
              )}
            />
          </div>
        </div>

        {/* Separator */}
        <span className="text-[var(--neutral-400)] text-sm">{t("to")}</span>

        {/* Max input */}
        <div className="flex-1">
          <label className="sr-only">{t("max")}</label>
          <div className="relative">
            <span className="absolute start-3 top-1/2 -translate-y-1/2 text-xs text-[var(--neutral-500)]">
              {t("currency")}
            </span>
            <Input
              type="number"
              placeholder={t("max")}
              value={localMax}
              onChange={(e) => setLocalMax(e.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              min={0}
              className={cn(
                "ps-12 h-9 text-sm",
                "[appearance:textfield]",
                "[&::-webkit-outer-spin-button]:appearance-none",
                "[&::-webkit-inner-spin-button]:appearance-none"
              )}
            />
          </div>
        </div>
      </div>

      {/* Price range hint */}
      <p className="text-xs text-[var(--neutral-500)]">
        {t("currency")} {priceRange.min} - {t("currency")} {priceRange.max}
      </p>
    </div>
  );
}
