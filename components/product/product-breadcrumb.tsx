"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { Home01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface ProductBreadcrumbProps {
  product: Product;
  className?: string;
}

// Map category slugs to translation keys
const categoryTranslationMap: Record<string, string> = {
  "3x3-cubes": "3x3Cubes",
  "2x2-cubes": "2x2Cubes",
  "big-cubes": "bigCubes",
  "smart-cubes": "smartCubes",
  accessories: "accessories",
  bundles: "bundles",
};

export function ProductBreadcrumb({ product, className }: ProductBreadcrumbProps) {
  const t = useTranslations("product.breadcrumb");
  const tCategories = useTranslations("categories");

  const categoryKey = categoryTranslationMap[product.category] || product.category;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("py-4", className)}
    >
      <ol className="flex items-center gap-2 text-sm">
        {/* Home */}
        <li>
          <Link
            href="/"
            className={cn(
              "flex items-center gap-1.5 text-[var(--neutral-500)]",
              "hover:text-[var(--neutral-900)] transition-colors duration-200"
            )}
          >
            <HugeiconsIcon icon={Home01Icon} className="w-4 h-4" />
            <span className="sr-only md:not-sr-only">{t("home")}</span>
          </Link>
        </li>

        {/* Separator */}
        <li className="text-[var(--neutral-300)]">
          <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4 rtl-flip" />
        </li>

        {/* Shop */}
        <li>
          <Link
            href="/shop"
            className={cn(
              "text-[var(--neutral-500)]",
              "hover:text-[var(--neutral-900)] transition-colors duration-200"
            )}
          >
            {t("shop")}
          </Link>
        </li>

        {/* Separator */}
        <li className="text-[var(--neutral-300)]">
          <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4 rtl-flip" />
        </li>

        {/* Category */}
        <li>
          <Link
            href={`/shop?category=${product.category}`}
            className={cn(
              "text-[var(--neutral-500)]",
              "hover:text-[var(--neutral-900)] transition-colors duration-200"
            )}
          >
            {tCategories(categoryKey)}
          </Link>
        </li>

        {/* Separator */}
        <li className="text-[var(--neutral-300)]">
          <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4 rtl-flip" />
        </li>

        {/* Product Name */}
        <li>
          <span
            className="text-[var(--neutral-900)] font-medium line-clamp-1 max-w-[200px] md:max-w-none"
            aria-current="page"
          >
            {product.name}
          </span>
        </li>
      </ol>
    </nav>
  );
}
