"use client";

import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Loading03Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ShopPaginationProps {
  onLoadMore: () => void;
  isPending: boolean;
  currentCount: number;
  total: number;
}

export function ShopPagination({
  onLoadMore,
  isPending,
  currentCount,
  total,
}: ShopPaginationProps) {
  const t = useTranslations("shop");

  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      {/* Progress indicator */}
      <div className="flex items-center gap-3 text-sm text-[var(--neutral-600)]">
        <div className="w-32 h-1.5 bg-[var(--neutral-200)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--brand-600)] rounded-full transition-all duration-300"
            style={{ width: `${(currentCount / total) * 100}%` }}
          />
        </div>
        <span>
          {currentCount} / {total}
        </span>
      </div>

      {/* Load More Button */}
      <Button
        onClick={onLoadMore}
        disabled={isPending}
        variant="outline"
        size="lg"
        className={cn(
          "min-w-[200px]",
          "border-[var(--neutral-200)]",
          "text-[var(--neutral-700)]",
          "hover:bg-[var(--neutral-50)]",
          "hover:border-[var(--neutral-300)]",
          "transition-all duration-200"
        )}
      >
        {isPending ? (
          <>
            <HugeiconsIcon
              icon={Loading03Icon}
              className="w-4 h-4 me-2 animate-spin"
              strokeWidth={2}
            />
            {t("loading")}
          </>
        ) : (
          t("loadMore")
        )}
      </Button>
    </div>
  );
}
