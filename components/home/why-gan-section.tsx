"use client";

import { useTranslations } from "next-intl";
import {
  TruckIcon,
  CheckmarkCircle01Icon,
  CustomerService01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Feature } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";

interface WhyGanSectionProps {
  features: Feature[];
  className?: string;
}

const iconMap: Record<string, typeof TruckIcon> = {
  TruckIcon,
  CheckmarkCircle01Icon,
  CustomerService01Icon,
};

export function WhyGanSection({ features, className }: WhyGanSectionProps) {
  const t = useTranslations("whyGan");

  const getTranslatedFeature = (feature: Feature) => {
    // Use icon name as translation key
    const iconKey = feature.icon;
    try {
      return {
        title: t(`${iconKey}.title`),
        description: t(`${iconKey}.description`),
        stat: t(`${iconKey}.stat`),
        statLabel: t(`${iconKey}.statLabel`),
      };
    } catch {
      return {
        title: feature.title,
        description: feature.description,
        stat: feature.stat,
        statLabel: feature.statLabel,
      };
    }
  };

  return (
    <section className={cn("py-16 md:py-20 bg-white", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          alignment="center"
        />

        <div className="grid md:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || TruckIcon;
            const translated = getTranslatedFeature(feature);

            return (
              <div
                key={index}
                className={cn(
                  "bg-[var(--neutral-50)] rounded-xl p-6 md:p-8 text-center",
                  "border border-[var(--neutral-100)]",
                  "transition-all duration-300",
                  "hover:border-[var(--neutral-200)]",
                  "hover:shadow-lg hover:shadow-black/[0.03]",
                  "animate-fade-in-up"
                )}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-xl flex items-center justify-center border border-[var(--neutral-200)] shadow-sm">
                  <HugeiconsIcon
                    icon={IconComponent}
                    className="w-5 h-5 text-[var(--neutral-700)]"
                  />
                </div>

                {/* Title */}
                <h3 className="font-semibold text-base text-[var(--neutral-900)] mb-2">
                  {translated.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[var(--neutral-600)] mb-5 leading-relaxed">
                  {translated.description}
                </p>

                {/* Stat */}
                <div className="pt-4 border-t border-[var(--neutral-200)]">
                  <p className="text-3xl md:text-4xl font-bold text-[var(--brand-600)]">
                    {translated.stat}
                  </p>
                  <p className="text-eyebrow text-[var(--neutral-500)] mt-1">
                    {translated.statLabel}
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
