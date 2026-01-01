"use client";

import { StarRating } from "@/components/shared/star-rating";
import { cn } from "@/lib/utils";

interface ProductRatingProps {
  rating: number;
  reviewsCount?: number;
  showCount?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "flagship";
  className?: string;
}

export function ProductRating({
  rating,
  reviewsCount,
  showCount = true,
  size = "sm",
  variant = "default",
  className,
}: ProductRatingProps) {
  const isFlagship = variant === "flagship";

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <StarRating
        rating={rating}
        size={size}
        showEmpty={false}
        variant={variant}
      />
      {showCount && reviewsCount !== undefined && (
        <span
          className={cn(
            "text-xs",
            isFlagship
              ? "text-[var(--neutral-400)]"
              : "text-[var(--neutral-500)] dark:text-[var(--neutral-400)]"
          )}
        >
          ({reviewsCount})
        </span>
      )}
    </div>
  );
}
