"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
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
  const t = useTranslations("newArrivals");
  const tCommon = useTranslations("common");

  return (
    <section className={cn("py-16 md:py-20 bg-white", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          alignment="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {products.slice(0, 10).map((product, index) => (
            <div 
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg" className="group">
            <Link href="/new-arrivals" className="flex items-center gap-2">
              {tCommon("viewAllProducts")}
              <HugeiconsIcon 
                icon={ArrowRight01Icon} 
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip" 
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
