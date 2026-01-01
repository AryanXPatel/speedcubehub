"use client";

import {
  Magnet01Icon,
  Settings01Icon,
  HexagonIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Feature } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";

interface WhyGanSectionProps {
  features: Feature[];
  className?: string;
}

const iconMap: Record<string, typeof Magnet01Icon> = {
  Magnet01Icon,
  Settings01Icon,
  Honeycomb01Icon: HexagonIcon,
};

export function WhyGanSection({ features, className }: WhyGanSectionProps) {
  return (
    <section className={cn("py-12 md:py-16 bg-neutral-50 dark:bg-neutral-900/30", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="ENGINEERING EXCELLENCE"
          title="WHY GAN CUBES"
          description="The technology that powers world records. Every GAN cube is precision-engineered for competition-level performance."
          alignment="center"
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || Settings01Icon;

            return (
              <div
                key={index}
                className="bg-white dark:bg-neutral-800 rounded-xl p-6 md:p-8 text-center border border-neutral-200 dark:border-neutral-700"
              >
                {/* Icon */}
                <div className="w-12 h-12 mx-auto mb-4 bg-neutral-100 dark:bg-neutral-700 rounded-full flex items-center justify-center">
                  <HugeiconsIcon
                    icon={IconComponent}
                    className="w-6 h-6 text-neutral-700 dark:text-neutral-300"
                  />
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg text-neutral-900 dark:text-white mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                  {feature.description}
                </p>

                {/* Stat */}
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  <p className="text-3xl md:text-4xl font-bold text-red-600">
                    {feature.stat}
                  </p>
                  <p className="text-xs text-neutral-500 uppercase tracking-wider">
                    {feature.statLabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
