"use client";

import { useTranslations } from "next-intl";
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
  const t = useTranslations("whyGan");

  // Feature translation keys mapped by icon name
  const featureTranslations: Record<string, { title: string; description: string; stat: string; statLabel: string }> = {
    Magnet01Icon: {
      title: t("maglevSystem.title"),
      description: t("maglevSystem.description"),
      stat: t("maglevSystem.stat"),
      statLabel: t("maglevSystem.statLabel"),
    },
    Settings01Icon: {
      title: t("gesElasticity.title"),
      description: t("gesElasticity.description"),
      stat: t("gesElasticity.stat"),
      statLabel: t("gesElasticity.statLabel"),
    },
    Honeycomb01Icon: {
      title: t("honeycombDesign.title"),
      description: t("honeycombDesign.description"),
      stat: t("honeycombDesign.stat"),
      statLabel: t("honeycombDesign.statLabel"),
    },
  };

  const getTranslatedFeature = (feature: Feature) => {
    const translations = featureTranslations[feature.icon];
    return translations || { title: feature.title, description: feature.description, stat: feature.stat, statLabel: feature.statLabel };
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
            const IconComponent = iconMap[feature.icon] || Settings01Icon;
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
