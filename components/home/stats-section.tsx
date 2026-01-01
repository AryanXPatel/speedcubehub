"use client";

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

export function StatsSection({ stats, className }: StatsSectionProps) {
  return (
    <section
      className={cn(
        "py-12 md:py-16 bg-neutral-900 dark:bg-neutral-950",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => {
            const IconComponent = iconMap[stat.icon] || StarIcon;

            return (
              <div key={index} className="text-center">
                <div className="mb-3 flex justify-center">
                  <HugeiconsIcon
                    icon={IconComponent}
                    className="w-6 h-6 text-neutral-400"
                  />
                </div>
                <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-neutral-400 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
