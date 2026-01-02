"use client";

import Link from "next/link";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { ProductCard } from "@/components/products/product-card";

interface BestSellersSectionProps {
  products: Product[];
  className?: string;
}

export function BestSellersSection({
  products,
  className,
}: BestSellersSectionProps) {
  return (
    <section className={cn("py-16 md:py-20 bg-[var(--neutral-50)]", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="CUSTOMER FAVORITES"
          title="Best Sellers"
          action={{ label: "View All", href: "/best-sellers" }}
          alignment="left"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-5">
          {products.slice(0, 6).map((product, index) => (
            <div 
              key={product.id} 
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard product={product} variant="compact" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
