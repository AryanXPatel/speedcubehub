"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductBadge } from "./product-badge";
import { ProductTags } from "./product-tags";
import { ProductRating } from "./product-rating";
import { ProductPrice } from "./product-price";
import { Button } from "@/components/ui/button";
import { FavouriteIcon, ShoppingCart01Icon, ViewIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "flagship";
  showQuickView?: boolean;
  showWishlist?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  variant = "default",
  showQuickView = true,
  showWishlist = true,
  className,
}: ProductCardProps) {
  const isFlagship = variant === "flagship";

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-xl overflow-hidden",
        "transition-all duration-300",
        isFlagship
          ? [
              "bg-[var(--neutral-900)]",
              "border border-white/10",
              "hover:border-[var(--gold)]/30",
              "hover:shadow-[0_0_30px_rgba(212,175,55,0.1)]",
            ]
          : [
              "bg-white dark:bg-[var(--neutral-900)]",
              "border border-[var(--neutral-200)] dark:border-white/10",
              "hover:border-[var(--neutral-300)] dark:hover:border-white/20",
              "card-hover",
            ],
        className
      )}
    >
      {/* Image Container */}
      <div
        className={cn(
          "relative aspect-square overflow-hidden",
          isFlagship
            ? "bg-[var(--neutral-950)]"
            : "bg-[var(--neutral-100)] dark:bg-[var(--neutral-800)]"
        )}
      >
        {/* Spotlight Effect (flagship only) */}
        {isFlagship && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[120%] h-[50%] bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-white/15 via-white/5 to-transparent pointer-events-none z-10" />
        )}

        <Link href={`/product/${product.slug}`} className="block h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={cn(
              "object-cover transition-transform duration-500",
              "group-hover:scale-105",
              isFlagship && "drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            )}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>

        {/* Badges - RTL aware */}
        {product.badges.length > 0 && (
          <div className="absolute top-2.5 start-2.5 flex flex-col gap-1.5 z-20">
            {product.badges.slice(0, 2).map((badge) => (
              <ProductBadge key={badge} badge={badge} variant={isFlagship ? "flagship" : "default"} />
            ))}
          </div>
        )}

        {/* Wishlist Button - RTL aware */}
        {showWishlist && (
          <button
            className={cn(
              "absolute top-2.5 end-2.5 p-2 rounded-full z-20",
              "transition-all duration-300",
              isFlagship
                ? [
                    "bg-white/10 backdrop-blur-sm border border-white/10",
                    "opacity-0 group-hover:opacity-100",
                    "hover:bg-white/20 hover:border-white/20",
                  ]
                : [
                    "bg-white/90 dark:bg-[var(--neutral-900)]/90 backdrop-blur-sm",
                    "border border-[var(--neutral-200)] dark:border-white/10",
                    "opacity-0 group-hover:opacity-100",
                    "hover:bg-white dark:hover:bg-[var(--neutral-800)]",
                    "hover:border-[var(--burgundy-500)] hover:scale-110",
                  ]
            )}
            aria-label="Add to wishlist"
          >
            <HugeiconsIcon
              icon={FavouriteIcon}
              className={cn(
                "w-4 h-4 transition-colors duration-200",
                isFlagship
                  ? "text-white/70 group-hover:text-white"
                  : "text-[var(--neutral-500)] group-hover:text-[var(--burgundy-500)]"
              )}
            />
          </button>
        )}

        {/* Quick View Overlay */}
        {showQuickView && (
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 p-3",
              "opacity-0 group-hover:opacity-100",
              "translate-y-2 group-hover:translate-y-0",
              "transition-all duration-300",
              isFlagship
                ? "bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                : "bg-gradient-to-t from-black/60 to-transparent"
            )}
          >
            <Button
              variant="secondary"
              size="sm"
              className={cn(
                "w-full font-medium",
                isFlagship
                  ? "bg-white hover:bg-[var(--neutral-100)] text-[var(--neutral-900)]"
                  : "bg-white hover:bg-[var(--neutral-100)] text-[var(--neutral-900)]"
              )}
            >
              <HugeiconsIcon icon={ViewIcon} className="w-4 h-4 me-1.5" />
              VIEW PRODUCT
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      <div
        className={cn(
          "flex flex-col flex-1",
          isFlagship ? "p-4 md:p-5" : "p-3 md:p-4"
        )}
      >
        {/* Tags */}
        {product.tags.length > 0 && (
          <ProductTags
            tags={product.tags}
            maxVisible={variant === "compact" ? 2 : 3}
            className="mb-2"
            variant={isFlagship ? "flagship" : "default"}
          />
        )}

        {/* Name */}
        <Link href={`/product/${product.slug}`}>
          <h3
            className={cn(
              "font-semibold line-clamp-2 mb-2",
              "transition-colors duration-200",
              isFlagship
                ? "text-white hover:text-[var(--gold)]"
                : "text-[var(--neutral-900)] dark:text-white hover:text-[var(--burgundy-600)] dark:hover:text-[var(--burgundy-400)]",
              variant === "compact" ? "text-sm" : "text-sm md:text-base"
            )}
          >
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <ProductRating
          rating={product.rating}
          reviewsCount={product.reviewsCount}
          className="mb-3"
          variant={isFlagship ? "flagship" : "default"}
        />

        {/* Price & Cart */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <ProductPrice
            price={product.price}
            originalPrice={product.originalPrice}
            size={variant === "compact" ? "sm" : "md"}
            variant={isFlagship ? "flagship" : "default"}
          />
          <Button
            size="icon"
            className={cn(
              "shrink-0 h-9 w-9 rounded-full",
              "transition-all duration-300",
              isFlagship
                ? [
                    "bg-[var(--gold)] hover:bg-[var(--gold)]/90",
                    "text-[var(--neutral-900)]",
                    "hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]",
                  ]
                : [
                    "bg-[var(--burgundy-600)] hover:bg-[var(--burgundy-500)]",
                    "text-white",
                    "hover:shadow-[0_0_20px_rgba(127,29,29,0.3)]",
                  ]
            )}
            aria-label="Add to cart"
          >
            <HugeiconsIcon icon={ShoppingCart01Icon} className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
