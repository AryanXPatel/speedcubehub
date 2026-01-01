"use client";

import Image from "next/image";
import Link from "next/link";
import {
  GridIcon,
  CubeIcon,
  WifiIcon,
  RepairIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Category } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

interface ShopByCategorySectionProps {
  categories: Category[];
  className?: string;
}

const iconMap: Record<string, typeof GridIcon> = {
  GridIcon,
  CubeIcon,
  WifiIcon,
  RepairIcon,
};

export function ShopByCategorySection({
  categories,
  className,
}: ShopByCategorySectionProps) {
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="CURATED CATEGORIES"
          title="COLLECTIONS"
          alignment="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.slice(0, 4).map((category) => {
            const IconComponent = iconMap[category.icon] || GridIcon;

            return (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="group relative bg-neutral-100 dark:bg-neutral-800 rounded-xl p-6 md:p-8 text-center transition-all duration-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:shadow-lg"
              >
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-4 bg-white dark:bg-neutral-900 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <HugeiconsIcon
                    icon={IconComponent}
                    className="w-8 h-8 text-neutral-700 dark:text-neutral-300"
                  />
                </div>

                {/* Name */}
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-1 uppercase tracking-wide text-sm">
                  {category.name}
                </h3>

                {/* Product Count */}
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  EXPLORE COLLECTION
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
