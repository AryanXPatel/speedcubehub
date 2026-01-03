"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface WholesaleSectionProps {
  className?: string;
}

export function WholesaleSection({ className }: WholesaleSectionProps) {
  const t = useTranslations("wholesale");
  const tCommon = useTranslations("common");

  return (
    <section className={cn("py-16 md:py-20 bg-white", className)}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {/* Wholesale */}
          <div
            className={cn(
              "bg-[var(--neutral-50)] rounded-xl p-6 md:p-8",
              "border border-[var(--neutral-100)]",
              "transition-all duration-300",
              "hover:border-[var(--neutral-200)]",
              "hover:shadow-lg hover:shadow-black/[0.03]"
            )}
          >
            <h3 className="text-display text-xl md:text-2xl font-bold text-[var(--neutral-900)] mb-3">
              {t("solutionsTitle")}
            </h3>
            <p className="text-[var(--neutral-600)] text-sm mb-6 leading-relaxed">
              {t("solutionsDescription")}
            </p>
            <Button asChild variant="outline" className="group">
              <Link href="/wholesale" className="flex items-center gap-2">
                {tCommon("contactSales")}
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip"
                />
              </Link>
            </Button>
          </div>

          {/* Philosophy */}
          <div
            className={cn(
              "bg-[var(--neutral-50)] rounded-xl p-6 md:p-8",
              "border border-[var(--neutral-100)]",
              "transition-all duration-300",
              "hover:border-[var(--neutral-200)]",
              "hover:shadow-lg hover:shadow-black/[0.03]"
            )}
          >
            <h3 className="text-display text-xl md:text-2xl font-bold text-[var(--neutral-900)] mb-3">
              {t("philosophyTitle")}
            </h3>
            <p className="text-[var(--neutral-600)] text-sm mb-6 leading-relaxed">
              {t("philosophyDescription")}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--neutral-900)] hover:text-[var(--brand-600)] transition-colors duration-200 group"
            >
              {t("ourPhilosophy")}
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
