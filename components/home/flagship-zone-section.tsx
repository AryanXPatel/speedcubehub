"use client";

import { Link } from "@/i18n/navigation";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";

interface FlagshipZoneSectionProps {
  products: Product[];
  className?: string;
}

export function FlagshipZoneSection({
  products,
  className,
}: FlagshipZoneSectionProps) {
  return (
    <section
      className={cn(
        "py-16 md:py-20",
        "bg-section-dark",
        className
      )}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            {/* Eyebrow with crown */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">👑</span>
              <p className="text-eyebrow text-[var(--gold)]">
                ELITE COLLECTION
              </p>
            </div>

            {/* Title */}
            <h2 className="text-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-2">
              FLAGSHIP ZONE
            </h2>

            {/* Description */}
            <p className="text-[var(--neutral-400)] max-w-md">
              Competition-grade cubes for serious speedcubers. World record technology in your hands.
            </p>
          </div>

          {/* CTA Button */}
          <Button
            asChild
            variant="outline"
            className={cn(
              "border-white/20 text-white",
              "hover:bg-white/10 hover:border-white/30",
              "transition-all duration-200",
              "group/btn"
            )}
          >
            <Link href="/flagship" className="flex items-center gap-2">
              View All Flagships
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 rtl-flip"
              />
            </Link>
          </Button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {products.slice(0, 4).map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard
                product={product}
                variant="flagship"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
