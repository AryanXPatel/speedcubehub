"use client";

import Link from "next/link";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";

interface NewArrivalsSectionProps {
  products: Product[];
  className?: string;
}

export function NewArrivalsSection({
  products,
  className,
}: NewArrivalsSectionProps) {
  return (
    <section className={cn("py-12 md:py-16 bg-neutral-50 dark:bg-neutral-900/30", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="JUST LANDED"
          title="NEW Arrivals"
          description="Fresh drops from top brands. Be the first to experience the latest in speedcubing technology."
          alignment="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {products.slice(0, 10).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/new-arrivals">View All Products →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
