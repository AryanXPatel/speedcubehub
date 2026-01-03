"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import {
  TruckDeliveryIcon,
  SecurityCheckIcon,
  Award01Icon,
  CustomerServiceIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface TrustFeaturesProps {
  className?: string;
}

export function TrustFeatures({ className }: TrustFeaturesProps) {
  const t = useTranslations("product.trust");

  const features = [
    {
      icon: TruckDeliveryIcon,
      title: t("freeDelivery"),
      description: t("freeDeliveryDesc"),
    },
    {
      icon: SecurityCheckIcon,
      title: t("genuineProducts"),
      description: t("genuineProductsDesc"),
    },
    {
      icon: Award01Icon,
      title: t("officialDealer"),
      description: t("officialDealerDesc"),
    },
    {
      icon: CustomerServiceIcon,
      title: t("support"),
      description: t("supportDesc"),
    },
  ];

  return (
    <section
      className={cn(
        "border-y border-[var(--neutral-100)]",
        "bg-[var(--neutral-50)]",
        "py-6 md:py-8",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-3 md:gap-4"
            >
              <div
                className={cn(
                  "shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-xl",
                  "bg-white border border-[var(--neutral-200)]",
                  "flex items-center justify-center",
                  "shadow-sm"
                )}
              >
                <HugeiconsIcon
                  icon={feature.icon}
                  className="w-5 h-5 text-[var(--brand-600)]"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--neutral-900)] leading-tight">
                  {feature.title}
                </div>
                <div className="text-xs text-[var(--neutral-500)] mt-0.5 leading-snug">
                  {feature.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
