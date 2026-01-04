"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

interface ShopHeaderProps {
  title?: string;
  description?: string;
  breadcrumbLabel?: string;
}

export function ShopHeader({ title, description, breadcrumbLabel }: ShopHeaderProps) {
  const t = useTranslations("shop");

  return (
    <div className="mb-8 md:mb-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link
              href="/"
              className={cn(
                "flex items-center gap-1.5",
                "text-[var(--neutral-500)]",
                "hover:text-[var(--neutral-700)]",
                "transition-colors duration-200"
              )}
            >
              <HugeiconsIcon
                icon={Home01Icon}
                className="w-4 h-4"
                strokeWidth={2}
              />
              <span>{t("breadcrumb.home")}</span>
            </Link>
          </li>
          <li className="text-[var(--neutral-400)]">
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="w-4 h-4 rtl:rotate-180"
              strokeWidth={2}
            />
          </li>
          <li>
            <span className="text-[var(--neutral-900)] font-medium">
              {breadcrumbLabel || t("breadcrumb.shop")}
            </span>
          </li>
        </ol>
      </nav>

      {/* Title & Description */}
      <div>
        <h1
          className={cn(
            "font-display font-bold tracking-tight",
            "text-3xl md:text-4xl lg:text-5xl",
            "text-[var(--neutral-900)]",
            "mb-2 md:mb-3"
          )}
        >
          {title || t("title")}
        </h1>
        <p className="text-[var(--neutral-600)] text-sm md:text-base max-w-2xl">
          {description || t("description")}
        </p>
      </div>
    </div>
  );
}
