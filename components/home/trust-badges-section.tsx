"use client";

import { useTranslations } from "next-intl";
import {
  Award01Icon,
  DeliveryTruck01Icon,
  Money01Icon,
  RefreshIcon,
  CheckmarkCircle01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { TrustBadge } from "@/types";
import { cn } from "@/lib/utils";

interface TrustBadgesSectionProps {
  badges: TrustBadge[];
  className?: string;
}

const iconMap: Record<string, typeof Award01Icon> = {
  Award01Icon,
  DeliveryTruck01Icon,
  Money01Icon,
  RefreshIcon,
  CheckmarkCircle01Icon,
  WhatsappIcon,
};

// Mapping from badge IDs to translation keys
const badgeTranslationKeys: Record<string, { title: string; description: string }> = {
  "official-dealer": { title: "officialDealer", description: "authorizedGanMoyu" },
  "same-day": { title: "sameDayDispatch", description: "dubaiOrders" },
  "cod": { title: "cashOnDelivery", description: "payWhenReceive" },
  "returns": { title: "sevenDayReturns", description: "easyHassleFree" },
  "genuine": { title: "genuineProducts", description: "authentic" },
  "whatsapp": { title: "whatsappSupport", description: "quickResponses" },
};

export function TrustBadgesSection({
  badges,
  className,
}: TrustBadgesSectionProps) {
  const t = useTranslations("trustBadges");

  return (
    <section
      className={cn(
        "py-4 bg-[var(--neutral-50)]",
        "border-y border-[var(--neutral-100)]",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-3 overflow-x-auto">
          {badges.map((badge, index) => {
            const IconComponent = iconMap[badge.icon] || Award01Icon;
            const isLast = index === badges.length - 1;
            const translationKeys = badgeTranslationKeys[badge.id];

            return (
              <div
                key={badge.id}
                className={cn(
                  "flex items-center gap-3 px-3 py-2",
                  "group cursor-default",
                  !isLast && "md:border-e md:border-[var(--neutral-200)]"
                )}
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white flex items-center justify-center border border-[var(--neutral-200)] shadow-sm group-hover:border-[var(--brand-200)] transition-colors duration-200">
                  <HugeiconsIcon
                    icon={IconComponent}
                    className="w-4 h-4 text-[var(--neutral-600)] group-hover:text-[var(--brand-600)] transition-colors duration-200"
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[var(--neutral-800)] leading-tight">
                    {translationKeys ? t(translationKeys.title) : badge.title}
                  </span>
                  <span className="text-[10px] text-[var(--neutral-500)] leading-tight hidden sm:block">
                    {translationKeys ? t(translationKeys.description) : badge.description}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
