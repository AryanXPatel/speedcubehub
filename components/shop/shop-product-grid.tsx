"use client";

import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { ProductCard } from "@/components/products/product-card";

interface ShopProductGridProps {
  products: Product[];
  isPending?: boolean;
}

export function ShopProductGrid({ products, isPending }: ShopProductGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5",
        isPending && "opacity-60 pointer-events-none"
      )}
    >
      {products.map((product, index) => (
        <div
          key={product.id}
          className="animate-fade-in-up"
          style={{ animationDelay: `${Math.min(index * 50, 400)}ms` }}
        >
          <ProductCard product={product} variant="default" />
        </div>
      ))}
    </div>
  );
}
