"use client";

import { useTranslations } from "next-intl";
import type { ProductBadge as ProductBadgeType } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ProductBadgeProps {
  badge: ProductBadgeType;
  variant?: "default" | "flagship";
  className?: string;
}

const badgeStyles: Record<ProductBadgeType, { className: string; flagshipClassName?: string; labelKey: string }> = {
  NEW: {
    className: "bg-[var(--burgundy-600)] hover:bg-[var(--burgundy-600)] text-white border-[var(--burgundy-600)]",
    flagshipClassName: "bg-[var(--burgundy-500)] hover:bg-[var(--burgundy-500)] text-white border-[var(--burgundy-500)]",
    labelKey: "new",
  },
  PRO: {
    className: "bg-[var(--neutral-900)] hover:bg-[var(--neutral-900)] text-white border-[var(--neutral-900)] dark:bg-white dark:text-[var(--neutral-900)] dark:border-white",
    flagshipClassName: "bg-white/90 hover:bg-white/90 text-[var(--neutral-900)] border-white/90",
    labelKey: "pro",
  },
  POPULAR: {
    className: "bg-[var(--burgundy-600)] hover:bg-[var(--burgundy-600)] text-white border-[var(--burgundy-600)]",
    flagshipClassName: "bg-[var(--burgundy-500)] hover:bg-[var(--burgundy-500)] text-white border-[var(--burgundy-500)]",
    labelKey: "popular",
  },
  SALE: {
    className: "bg-[var(--brand-600)] hover:bg-[var(--brand-600)] text-white border-[var(--brand-600)]",
    flagshipClassName: "bg-[var(--brand-500)] hover:bg-[var(--brand-500)] text-white border-[var(--brand-500)]",
    labelKey: "sale",
  },
  FLAGSHIP: {
    className: "bg-[var(--gold)] hover:bg-[var(--gold)] text-[var(--neutral-900)] border-[var(--gold)]",
    flagshipClassName: "bg-[var(--gold)] hover:bg-[var(--gold)] text-[var(--neutral-900)] border-[var(--gold)] shadow-[0_0_10px_rgba(212,175,55,0.3)]",
    labelKey: "flagship",
  },
  SMART_TECH: {
    className: "bg-[var(--neutral-800)] hover:bg-[var(--neutral-800)] text-white border-[var(--neutral-800)]",
    flagshipClassName: "bg-[var(--neutral-700)] hover:bg-[var(--neutral-700)] text-white border-[var(--neutral-700)]",
    labelKey: "smartTech",
  },
};

export function ProductBadge({ badge, variant = "default", className }: ProductBadgeProps) {
  const t = useTranslations("common");
  const style = badgeStyles[badge];
  const isFlagship = variant === "flagship";

  return (
    <Badge
      className={cn(
        "text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded",
        "uppercase",
        isFlagship && style.flagshipClassName ? style.flagshipClassName : style.className,
        className
      )}
    >
      {t(style.labelKey)}
    </Badge>
  );
}
