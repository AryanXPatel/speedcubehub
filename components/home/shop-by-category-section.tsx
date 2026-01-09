"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  GridIcon,
  CubeIcon,
  WifiIcon,
  RepairIcon,
  ArrowRight01Icon,
  PackageIcon,
  PuzzleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Category } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";

interface ShopByCategorySectionProps {
  categories: Category[];
  className?: string;
}

const iconMap: Record<string, typeof GridIcon> = {
  GridIcon,
  CubeIcon,
  WifiIcon,
  RepairIcon,
  PackageIcon,
  PuzzleIcon,
};

export function ShopByCategorySection({
  categories,
  className,
}: ShopByCategorySectionProps) {
  const t = useTranslations("collections");
  const tCategories = useTranslations("categories");
  const tCommon = useTranslations("common");

  return (
    <section className={cn("py-16 md:py-20 bg-[var(--neutral-50)]", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          alignment="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {categories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || GridIcon;

            return (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className={cn(
                  "group relative bg-white rounded-xl p-5 md:p-6 text-center",
                  "border border-[var(--neutral-200)]",
                  "transition-all duration-300",
                  "hover:border-[var(--neutral-300)]",
                  "hover:shadow-xl hover:shadow-black/[0.04]",
                  "hover:-translate-y-1",
                  "animate-fade-in-up"
                )}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {/* Icon */}
                <div className={cn(
                  "w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center",
                  "bg-[var(--neutral-50)] border border-[var(--neutral-100)]",
                  "group-hover:bg-[var(--brand-50)] group-hover:border-[var(--brand-100)]",
                  "transition-all duration-300 group-hover:scale-105"
                )}>
                  <HugeiconsIcon
                    icon={IconComponent}
                    className="w-6 h-6 text-[var(--neutral-600)] group-hover:text-[var(--brand-600)] transition-colors duration-300"
                  />
                </div>

                {/* Name */}
                <h3 className="font-semibold text-[var(--neutral-900)] mb-1 text-sm">
                  {category.name}
                </h3>

                {/* CTA */}
                <p className="text-eyebrow text-[var(--neutral-400)] flex items-center justify-center gap-1 group-hover:text-[var(--brand-600)] transition-colors duration-200">
                  {tCommon("learnMore")}
                  <HugeiconsIcon 
                    icon={ArrowRight01Icon} 
                    className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip" 
                  />
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
