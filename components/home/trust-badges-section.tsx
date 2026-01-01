"use client";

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

export function TrustBadgesSection({
  badges,
  className,
}: TrustBadgesSectionProps) {
  return (
    <section
      className={cn(
        "py-4 bg-[var(--neutral-100)] dark:bg-[var(--neutral-900)]/50",
        "border-y border-[var(--neutral-200)] dark:border-white/5",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-4 gap-y-3 md:gap-x-0">
          {badges.map((badge, index) => {
            const IconComponent = iconMap[badge.icon] || Award01Icon;
            const isLast = index === badges.length - 1;

            return (
              <div
                key={badge.id}
                className={cn(
                  "flex items-center gap-3 px-4 py-2",
                  "group cursor-default",
                  // Divider between items (hidden on mobile, shown on md+)
                  !isLast && "md:border-e md:border-[var(--neutral-200)] dark:md:border-white/10"
                )}
              >
                {/* Icon */}
                <div className="flex-shrink-0">
                  <HugeiconsIcon
                    icon={IconComponent}
                    className={cn(
                      "w-5 h-5",
                      "text-[var(--neutral-500)] group-hover:text-[var(--burgundy-600)]",
                      "transition-colors duration-200"
                    )}
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[var(--neutral-800)] dark:text-white leading-tight">
                    {badge.title}
                  </span>
                  <span className="text-[10px] text-[var(--neutral-500)] dark:text-[var(--neutral-400)] leading-tight hidden sm:block">
                    {badge.description}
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
