"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("common");
  const isCompact = variant === "compact";
  const isFlagship = variant === "flagship";

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-xl overflow-hidden",
        "bg-white",
        "border border-[var(--neutral-200)]",
        "transition-all duration-300",
        "hover:border-[var(--neutral-300)]",
        "hover:shadow-lg hover:shadow-black/[0.04]",
        "hover:-translate-y-1",
        className
      )}
    >
      {/* Image Container */}
      <div
        className={cn(
          "relative aspect-square overflow-hidden",
          "bg-[var(--neutral-50)]"
        )}
      >
        <Link href={`/product/${product.slug}`} className="block h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={cn(
              "object-cover transition-transform duration-500",
              "group-hover:scale-105"
            )}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>

        {/* Badges - Top start */}
        {product.badges.length > 0 && (
          <div className="absolute top-2.5 start-2.5 flex flex-col gap-1.5 z-20">
            {product.badges.slice(0, 2).map((badge) => (
              <ProductBadge key={badge} badge={badge} variant="default" />
            ))}
          </div>
        )}

        {/* Wishlist Button - Top end */}
        {showWishlist && (
          <button
            className={cn(
              "absolute top-2.5 end-2.5 p-2 rounded-full z-20",
              "bg-white/90 backdrop-blur-sm",
              "border border-[var(--neutral-200)]",
              "opacity-0 group-hover:opacity-100",
              "transition-all duration-200",
              "hover:bg-white hover:border-[var(--brand-500)]",
              "hover:scale-105"
            )}
            aria-label={t("addToWishlist")}
          >
            <HugeiconsIcon
              icon={FavouriteIcon}
              className="w-4 h-4 text-[var(--neutral-500)] transition-colors duration-200 group-hover:text-[var(--brand-500)]"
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
              "bg-gradient-to-t from-black/50 to-transparent"
            )}
          >
            <Button
              variant="secondary"
              size="sm"
              className="w-full font-medium bg-white hover:bg-[var(--neutral-50)] text-[var(--neutral-900)]"
            >
              <HugeiconsIcon icon={ViewIcon} className="w-4 h-4 me-1.5" />
              {t("quickView")}
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={cn("flex flex-col flex-1", isCompact ? "p-3" : "p-4")}>
        {/* Tags */}
        {product.tags.length > 0 && (
          <ProductTags
            tags={product.tags}
            maxVisible={isCompact ? 2 : 3}
            className="mb-2"
            variant="default"
          />
        )}

        {/* Name */}
        <Link href={`/product/${product.slug}`}>
          <h3
            className={cn(
              "font-semibold line-clamp-2 mb-2",
              "text-[var(--neutral-900)]",
              "transition-colors duration-200",
              "hover:text-[var(--brand-600)]",
              isCompact ? "text-sm" : "text-sm md:text-[15px]"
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
          variant="default"
        />

        {/* Price & Cart */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <ProductPrice
            price={product.price}
            originalPrice={product.originalPrice}
            size={isCompact ? "sm" : "md"}
            variant="default"
          />
          <Button
            size="icon"
            className={cn(
              "shrink-0 h-9 w-9 rounded-full",
              "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
              "text-white",
              "transition-all duration-200",
              "hover:shadow-md hover:shadow-[var(--brand-500)]/20"
            )}
            aria-label={t("addToCart")}
          >
            <HugeiconsIcon icon={ShoppingCart01Icon} className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
