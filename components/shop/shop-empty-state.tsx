"use client";

import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { SearchRemoveIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ShopEmptyStateProps {
  onClearFilters: () => void;
}

export function ShopEmptyState({ onClearFilters }: ShopEmptyStateProps) {
  const t = useTranslations("shop");

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        "py-16 md:py-24 px-4",
        "text-center"
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "w-20 h-20 rounded-2xl mb-6",
          "bg-[var(--neutral-100)]",
          "flex items-center justify-center"
        )}
      >
        <HugeiconsIcon
          icon={SearchRemoveIcon}
          className="w-10 h-10 text-[var(--neutral-400)]"
          strokeWidth={1.5}
        />
      </div>

      {/* Text */}
      <h3
        className={cn(
          "font-display font-semibold",
          "text-xl md:text-2xl",
          "text-[var(--neutral-900)]",
          "mb-2"
        )}
      >
        {t("noResults")}
      </h3>
      <p className="text-[var(--neutral-600)] text-sm md:text-base mb-6 max-w-md">
        {t("noResultsDescription")}
      </p>

      {/* CTA */}
      <Button
        onClick={onClearFilters}
        className={cn(
          "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
          "text-white font-medium",
          "transition-all duration-200",
          "hover:shadow-md hover:shadow-[var(--brand-500)]/20"
        )}
      >
        {t("browseAll")}
      </Button>
    </div>
  );
}
