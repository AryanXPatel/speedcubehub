"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Tick01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { SkillLevel } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

interface ShopBySkillSectionProps {
  levels: SkillLevel[];
  className?: string;
}

export function ShopBySkillSection({
  levels,
  className,
}: ShopBySkillSectionProps) {
  const t = useTranslations("shopBySkill");
  const tCommon = useTranslations("common");

  // Translation keys for skill levels
  const levelTranslations: Record<string, { title: string; subtitle: string; features: string[] }> = {
    beginner: {
      title: t("beginner"),
      subtitle: t("beginnerSubtitle"),
      features: [
        t("beginnerFeatures.nonMagnetic"),
        t("beginnerFeatures.smoothTurning"),
        t("beginnerFeatures.budgetFriendly"),
      ],
    },
    intermediate: {
      title: t("intermediate"),
      subtitle: t("intermediateSubtitle"),
      features: [
        t("intermediateFeatures.magnetic"),
        t("intermediateFeatures.cornerMagnets"),
        t("intermediateFeatures.adjustableTension"),
      ],
    },
    competition: {
      title: t("competition"),
      subtitle: t("competitionSubtitle"),
      features: [
        t("competitionFeatures.maglevSystem"),
        t("competitionFeatures.proAdjustments"),
        t("competitionFeatures.competitionReady"),
      ],
    },
  };

  const getTranslatedLevel = (level: SkillLevel) => {
    const translations = levelTranslations[level.level];
    return translations || { title: level.title, subtitle: level.subtitle, features: level.features };
  };

  return (
    <section className={cn("py-16 md:py-20 bg-white", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          alignment="center"
        />

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {levels.map((level, index) => {
            const translated = getTranslatedLevel(level);

            return (
              <div
                key={level.id}
                className={cn(
                  "group relative bg-white",
                  "rounded-xl overflow-hidden",
                  "border border-[var(--neutral-200)]",
                  "transition-all duration-300",
                  "hover:border-[var(--neutral-300)]",
                  "hover:shadow-xl hover:shadow-black/[0.04]",
                  "hover:-translate-y-1",
                  "animate-fade-in-up"
                )}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {/* Accent line */}
                <div
                  className="h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: level.color }}
                />

                <div className="p-5 lg:p-6">
                  {/* Header */}
                  <div className="mb-5">
                    <h3
                      className="text-display text-lg font-bold tracking-tight mb-1"
                      style={{ color: level.color }}
                    >
                      {translated.title}
                    </h3>
                    <p className="text-sm text-[var(--neutral-500)]">
                      {translated.subtitle}
                    </p>
                  </div>

                  {/* Image */}
                  <div className="relative aspect-square mb-5 rounded-lg overflow-hidden bg-[var(--neutral-50)]">
                    <Image
                      src={level.image}
                      alt={translated.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  {/* Recommended Product */}
                  <div className="mb-4 p-3 rounded-lg bg-[var(--neutral-50)]">
                    <p className="text-eyebrow text-[var(--neutral-400)] mb-0.5">
                      {tCommon("recommended")}
                    </p>
                    <p className="font-semibold text-[var(--neutral-900)] text-sm">
                      {level.level === "beginner" && "GAN 356 RS"}
                      {level.level === "intermediate" && "GAN 356 M Standard"}
                      {level.level === "competition" && "GAN 12 MagLev"}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-5">
                    {translated.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center gap-2.5 text-sm text-[var(--neutral-600)]"
                      >
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                          <HugeiconsIcon
                            icon={Tick01Icon}
                            className="w-2.5 h-2.5 text-emerald-600"
                          />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price Range & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-[var(--neutral-100)]">
                    <div>
                      <p className="text-eyebrow text-[var(--neutral-400)] mb-0.5">
                        {tCommon("from")}
                      </p>
                      <p className="font-bold text-[var(--neutral-900)]">
                        {level.priceRange}
                      </p>
                    </div>
                    <Button
                      asChild
                      size="sm"
                      className={cn(
                        "bg-[var(--neutral-900)] hover:bg-[var(--neutral-800)]",
                        "text-white",
                        "transition-all duration-200",
                        "group/btn"
                      )}
                    >
                      <Link href={`/skill/${level.level}`} className="flex items-center gap-1.5">
                        {tCommon("shopNow")}
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 rtl-flip"
                        />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
