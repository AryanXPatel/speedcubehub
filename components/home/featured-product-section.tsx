"use client";

import Image from "next/image";
import Link from "next/link";
import type { FeaturedProduct } from "@/types";
import { cn } from "@/lib/utils";
import { StarRating } from "@/components/shared/star-rating";
import { Button } from "@/components/ui/button";

interface FeaturedProductSectionProps {
  product: FeaturedProduct;
  className?: string;
}

export function FeaturedProductSection({
  product,
  className,
}: FeaturedProductSectionProps) {
  return (
    <section
      className={cn(
        "py-16 md:py-24",
        "bg-[var(--neutral-100)] dark:bg-[var(--neutral-900)]",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Product Image - Left Side */}
          <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--neutral-200)] to-[var(--neutral-300)] dark:from-[var(--neutral-800)] dark:to-[var(--neutral-700)] rounded-2xl" />
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain drop-shadow-2xl p-8 relative z-10"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Product Details - Right Side */}
          <div className="text-center lg:text-start">
            {/* Eyebrow */}
            <p className="text-eyebrow text-[var(--neutral-500)] dark:text-[var(--neutral-400)] mb-4">
              {product.eyebrow}
            </p>

            {/* Product Name */}
            <h2 className="text-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--neutral-900)] dark:text-white mb-6">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
              <StarRating rating={product.rating} size="md" />
              <span className="text-sm font-medium text-[var(--neutral-600)] dark:text-[var(--neutral-400)] tracking-wide">
                {product.reviewsCount.toLocaleString()} REVIEWS
              </span>
            </div>

            {/* Description */}
            <p className="text-[var(--neutral-600)] dark:text-[var(--neutral-400)] text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
              {product.description}
            </p>

            {/* CTA Button */}
            <Button
              asChild
              size="lg"
              className={cn(
                "px-8 h-12 text-sm font-semibold tracking-wide",
                "bg-[var(--neutral-900)] dark:bg-white",
                "text-white dark:text-[var(--neutral-900)]",
                "hover:bg-[var(--neutral-800)] dark:hover:bg-[var(--neutral-100)]",
                "transition-all duration-200"
              )}
            >
              <Link href={product.ctaHref}>
                {product.ctaLabel}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
