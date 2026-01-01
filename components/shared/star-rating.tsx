"use client";

import { StarIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showEmpty?: boolean;
  variant?: "default" | "flagship";
  className?: string;
}

const sizeMap = {
  sm: "w-3 h-3",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export function StarRating({
  rating,
  maxRating = 5,
  size = "md",
  showEmpty = true,
  variant = "default",
  className,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = maxRating - fullStars - (hasHalfStar ? 1 : 0);
  const isFlagship = variant === "flagship";

  // Gold color for flagship, amber for default
  const starColor = isFlagship
    ? "text-[var(--gold)] fill-[var(--gold)]"
    : "text-amber-400 fill-amber-400";

  const emptyColor = isFlagship
    ? "text-[var(--neutral-600)]"
    : "text-[var(--neutral-300)] dark:text-[var(--neutral-600)]";

  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {/* Full stars */}
      {Array.from({ length: fullStars }).map((_, i) => (
        <HugeiconsIcon
          key={`full-${i}`}
          icon={StarIcon}
          className={cn(sizeMap[size], starColor)}
        />
      ))}
      {/* Half star */}
      {hasHalfStar && (
        <div className="relative">
          <HugeiconsIcon
            icon={StarIcon}
            className={cn(
              sizeMap[size],
              showEmpty ? emptyColor : "text-transparent"
            )}
          />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <HugeiconsIcon
              icon={StarIcon}
              className={cn(sizeMap[size], starColor)}
            />
          </div>
        </div>
      )}
      {/* Empty stars */}
      {showEmpty &&
        Array.from({ length: emptyStars }).map((_, i) => (
          <HugeiconsIcon
            key={`empty-${i}`}
            icon={StarIcon}
            className={cn(sizeMap[size], emptyColor)}
          />
        ))}
    </div>
  );
}
