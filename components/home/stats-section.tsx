"use client";

import { useTranslations } from "next-intl";
import {
  GroupIcon,
  PackageIcon,
  StarIcon,
  TruckIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Stat } from "@/types";
import { cn } from "@/lib/utils";

interface StatsSectionProps {
  stats: Stat[];
  className?: string;
}

const iconMap: Record<string, typeof GroupIcon> = {
  GroupIcon,
  PackageIcon,
  StarIcon,
  TruckIcon,
};

// Mapping from stat labels to translation keys
const statLabelKeys: Record<string, string> = {
  "UAE CUBERS SERVED": "uaeCubersServed",
  "BRANDS AVAILABLE": "brandsAvailable",
  "AVERAGE RATING": "averageRating",
  "AVG. DELIVERY TIME": "avgDeliveryTime",
};

export function StatsSection({ stats, className }: StatsSectionProps) {
  const t = useTranslations("stats");

  return (
    <section
      className={cn(
        "py-14 md:py-16 bg-[var(--neutral-50)] border-y border-[var(--neutral-100)]",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const IconComponent = iconMap[stat.icon] || StarIcon;
            const labelKey = statLabelKeys[stat.label];

            return (
              <div
                key={index}
                className={cn(
                  "text-center p-4 rounded-xl",
                  "transition-all duration-300",
                  "hover:bg-white hover:shadow-lg hover:shadow-black/[0.03]",
                  "animate-fade-in-up"
                )}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="mb-3 flex justify-center">
                  <div className="w-10 h-10 rounded-lg bg-white border border-[var(--neutral-200)] flex items-center justify-center shadow-sm">
                    <HugeiconsIcon
                      icon={IconComponent}
                      className="w-5 h-5 text-[var(--brand-600)]"
                    />
                  </div>
                </div>
                <p className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-1">
                  {stat.value}
                </p>
                <p className="text-eyebrow text-[var(--neutral-500)]">
                  {labelKey ? t(labelKey) : stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
