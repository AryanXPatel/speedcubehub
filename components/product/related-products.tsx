"use client";

import { useTranslations } from "next-intl";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeader } from "@/components/shared/section-header";

interface RelatedProductsProps {
  products: Product[];
  className?: string;
}

export function RelatedProducts({ products, className }: RelatedProductsProps) {
  const t = useTranslations("product");

  if (products.length === 0) return null;

  return (
    <section
      className={cn(
        "py-12 md:py-16",
        "bg-[var(--neutral-50)]",
        "border-t border-[var(--neutral-100)]",
        className
      )}
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <SectionHeader
          eyebrow={t("related.eyebrow")}
          title={t("related.title")}
          description={t("related.description")}
          className="mb-8 md:mb-10"
        />

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard product={product} variant="default" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
