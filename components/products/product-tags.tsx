"use client";

import type { ProductTag } from "@/types";
import { cn } from "@/lib/utils";

interface ProductTagsProps {
  tags: ProductTag[];
  maxVisible?: number;
  variant?: "default" | "flagship";
  className?: string;
}

export function ProductTags({
  tags,
  maxVisible = 3,
  variant = "default",
  className,
}: ProductTagsProps) {
  const visibleTags = tags.slice(0, maxVisible);
  const remainingCount = tags.length - maxVisible;
  const isFlagship = variant === "flagship";

  return (
    <div className={cn("flex flex-wrap items-center gap-1", className)}>
      {visibleTags.map((tag, index) => (
        <span
          key={index}
          className={cn(
            "inline-flex items-center px-2 py-0.5 text-xs sm:text-[10px] font-medium rounded",
            isFlagship
              ? "bg-primary/20 text-[var(--neutral-300)]"
              : "bg-primary/20 text-[var(--neutral-400)]"
          )}
        >
          {tag.label}
        </span>
      ))}
      {remainingCount > 0 && (
        <span
          className={cn(
            "inline-flex items-center px-2 py-0.5 text-xs sm:text-[10px] font-medium rounded",
            isFlagship
              ? "bg-primary/10 text-[var(--neutral-500)]"
              : "bg-primary/10 text-[var(--neutral-500)]"
          )}
        >
          +{remainingCount}
        </span>
      )}
    </div>
  );
}
