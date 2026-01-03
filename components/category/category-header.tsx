"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/types";

interface CategoryHeaderProps {
  category: Category;
  productCount: number;
}

export function CategoryHeader({ category, productCount }: CategoryHeaderProps) {
  const t = useTranslations("category");
  const tPages = useTranslations(`category.pages.${category.slug}`);

  // Get translated title and description, fallback to category data
  const title = tPages("title");
  const description = tPages("description");

  return (
    <div className="mb-8 md:mb-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link
              href="/"
              className={cn(
                "flex items-center gap-1.5",
                "text-[var(--neutral-500)]",
                "hover:text-[var(--neutral-700)]",
                "transition-colors duration-200"
              )}
            >
              <HugeiconsIcon
                icon={Home01Icon}
                className="w-4 h-4"
                strokeWidth={2}
              />
              <span>{t("breadcrumb.home")}</span>
            </Link>
          </li>
          <li className="text-[var(--neutral-400)]">
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="w-4 h-4 rtl:rotate-180"
              strokeWidth={2}
            />
          </li>
          <li>
            <Link
              href="/shop"
              className={cn(
                "text-[var(--neutral-500)]",
                "hover:text-[var(--neutral-700)]",
                "transition-colors duration-200"
              )}
            >
              {t("breadcrumb.shop")}
            </Link>
          </li>
          <li className="text-[var(--neutral-400)]">
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="w-4 h-4 rtl:rotate-180"
              strokeWidth={2}
            />
          </li>
          <li>
            <span className="text-[var(--neutral-900)] font-medium">
              {title}
            </span>
          </li>
        </ol>
      </nav>

      {/* Title & Description */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h1
            className={cn(
              "font-display font-bold tracking-tight",
              "text-3xl md:text-4xl lg:text-5xl",
              "text-[var(--neutral-900)]",
              "mb-2 md:mb-3"
            )}
          >
            {title}
          </h1>
          <p className="text-[var(--neutral-600)] text-sm md:text-base max-w-2xl">
            {description}
          </p>
        </div>

        {/* Product Count Badge */}
        <Badge
          className={cn(
            "shrink-0 self-start md:self-auto",
            "bg-[var(--neutral-100)] text-[var(--neutral-700)]",
            "border border-[var(--neutral-200)]",
            "px-3 py-1.5 text-sm font-medium",
            "rounded-full"
          )}
        >
          {productCount === 1
            ? t("productsCountSingular", { count: productCount })
            : t("productsCount", { count: productCount })}
        </Badge>
      </div>
    </div>
  );
}
