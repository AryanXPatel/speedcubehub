"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { CountdownTimer } from "@/components/shared/countdown-timer";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";

interface HotDealsSectionProps {
  products: Product[];
  endDate?: Date;
  className?: string;
}

export function HotDealsSection({
  products,
  endDate = new Date(Date.now() + 24 * 60 * 60 * 1000),
  className,
}: HotDealsSectionProps) {
  const t = useTranslations("hotDeals");
  const tCommon = useTranslations("common");

  return (
    <section className={cn("py-16 md:py-20", className)}>
      <div className="container mx-auto px-4">
        {/* Header - More refined */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            {/* Eyebrow - Subtle, not red */}
            <p className="text-eyebrow text-[var(--neutral-500)] dark:text-[var(--neutral-400)] mb-2">
              {t("eyebrow")}
            </p>
            {/* Title - Clean, no emoji */}
            <h2 className="text-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--neutral-900)] dark:text-white">
              {t("title")}
            </h2>
            <p className="mt-3 text-[var(--neutral-600)] dark:text-[var(--neutral-400)] max-w-md">
              {t("description")}
            </p>
          </div>

          {/* Timer - Refined styling */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="text-sm font-medium text-[var(--neutral-500)] dark:text-[var(--neutral-400)] uppercase tracking-wide">
              {t("endsIn")}
            </span>
            <CountdownTimer endDate={endDate} />
          </div>
        </div>

        {/* Product Grid - Enhanced with staggered animations */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {products.slice(0, 8).map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard product={product} variant="default" />
            </div>
          ))}
        </div>

        {/* CTA - More elegant */}
        <div className="mt-10 text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group/btn"
          >
            <Link href="/deals" className="flex items-center gap-2">
              {tCommon("viewAllDeals")}
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 rtl-flip"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
