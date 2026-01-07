"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { FeaturedProduct } from "@/types";
import { cn } from "@/lib/utils";
import { StarRating } from "@/components/shared/star-rating";
import { Button } from "@/components/ui/button";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface FeaturedProductSectionProps {
  product: FeaturedProduct;
  className?: string;
}

export function FeaturedProductSection({
  product,
  className,
}: FeaturedProductSectionProps) {
  const tCommon = useTranslations("common");
  const tFeatured = useTranslations("featured");

  return (
    <section
      className={cn(
        "py-16 md:py-20 bg-[var(--neutral-50)]",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Product Image - Left Side */}
          <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
            {/* Subtle background shape */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-[var(--neutral-100)] to-[var(--brand-50)]/50 rounded-3xl" />
            
            {/* Decorative rings */}
            <div className="absolute inset-8 border border-[var(--neutral-200)]/40 rounded-full" />
            <div className="absolute inset-16 border border-[var(--neutral-200)]/30 rounded-full" />
            
            <div className="relative z-10 p-4 sm:p-8 animate-float">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain drop-shadow-xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* Product Details - Right Side */}
          <div className="text-center lg:text-start">
            {/* Eyebrow */}
            <p className="text-eyebrow text-[var(--brand-600)] mb-3 font-semibold">
              {tFeatured("eyebrow")}
            </p>

            {/* Product Name */}
            <h2 className="text-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--neutral-900)] mb-5">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-5">
              <StarRating rating={product.rating} size="md" />
              <span className="text-sm font-medium text-[var(--neutral-500)] tracking-wide">
                {product.reviewsCount.toLocaleString()} {tCommon("reviews")}
              </span>
            </div>

            {/* Description */}
            <p className="text-[var(--neutral-600)] text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
              {tFeatured("description")}
            </p>

            {/* CTA Button */}
            <Button
              asChild
              size="lg"
              className={cn(
                "px-6 h-12 text-sm font-semibold",
                "bg-[var(--neutral-900)] hover:bg-[var(--neutral-800)]",
                "text-white",
                "transition-all duration-200",
                "hover:shadow-lg hover:shadow-black/10",
                "hover:-translate-y-0.5",
                "group"
              )}
            >
              <Link href={product.ctaHref} className="flex items-center gap-2">
                {product.ctaLabel}
                <HugeiconsIcon 
                  icon={ArrowRight01Icon} 
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip" 
                />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
