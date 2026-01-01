"use client";

import { formatPrice, calculateDiscount } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductPriceProps {
  price: number;
  originalPrice?: number;
  currency?: "AED";
  size?: "sm" | "md" | "lg";
  variant?: "default" | "flagship";
  className?: string;
  showDiscount?: boolean;
}

const sizeStyles = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg md:text-xl",
};

export function ProductPrice({
  price,
  originalPrice,
  currency = "AED",
  size = "md",
  variant = "default",
  className,
  showDiscount = true,
}: ProductPriceProps) {
  const discount = originalPrice ? calculateDiscount(price, originalPrice) : 0;
  const hasDiscount = discount > 0;
  const isFlagship = variant === "flagship";

  return (
    <div className={cn("flex items-center gap-2 flex-wrap", className)}>
      <span
        className={cn(
          "font-bold",
          sizeStyles[size],
          isFlagship
            ? "text-white"
            : "text-[var(--neutral-900)] dark:text-white"
        )}
      >
        {formatPrice(price, currency)}
      </span>
      {hasDiscount && originalPrice && (
        <>
          <span
            className={cn(
              "line-through",
              size === "sm" ? "text-xs" : "text-sm",
              isFlagship
                ? "text-[var(--neutral-500)]"
                : "text-[var(--neutral-400)]"
            )}
          >
            {formatPrice(originalPrice, currency)}
          </span>
          {showDiscount && (
            <span
              className={cn(
                "text-xs font-semibold px-1.5 py-0.5 rounded",
                isFlagship
                  ? "text-emerald-400 bg-emerald-500/20"
                  : "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400"
              )}
            >
              -{discount}%
            </span>
          )}
        </>
      )}
    </div>
  );
}
