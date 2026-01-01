"use client";

import Link from "next/link";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";

interface BestSellersSectionProps {
  products: Product[];
  className?: string;
}

export function BestSellersSection({
  products,
  className,
}: BestSellersSectionProps) {
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="CUSTOMER FAVORITES"
          title="BEST SELLERS"
          action={{ label: "View All Products", href: "/best-sellers" }}
          alignment="left"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  );
}
