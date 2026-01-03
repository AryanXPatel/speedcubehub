"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowDown01Icon, Cancel01Icon, LanguageCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { mainNavigation } from "@/data/navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const t = useTranslations("header");
  const tNav = useTranslations("navigation");

  // Map navigation labels to translation keys
  const navLabelKeys: Record<string, string> = {
    "Shop All": "shopAll",
    "3x3 Cubes": "3x3Cubes",
    "Magnetic 3x3": "magnetic3x3",
    "Non-Magnetic 3x3": "nonMagnetic3x3",
    "Budget 3x3": "budget3x3",
    "Competition 3x3": "competition3x3",
    "Big Cubes": "bigCubes",
    "4x4 Cubes": "4x4Cubes",
    "5x5 Cubes": "5x5Cubes",
    "6x6 Cubes": "6x6Cubes",
    "7x7+ Cubes": "7x7PlusCubes",
    "Smart Cubes": "smartCubes",
    "GAN Smart Cubes": "ganSmartCubes",
    "MoYu Smart Cubes": "moyuSmartCubes",
    "Smart Timers": "smartTimers",
    "Accessories": "accessories",
    "Timers": "timers",
    "Lubes": "lubes",
    "Mats": "mats",
    "Bags & Cases": "bagsCases",
    "Bundles": "bundles",
    "2x2 Cubes": "2x2Cubes",
  };

  const getNavLabel = (label: string) => {
    const key = navLabelKeys[label];
    return key ? tNav(key) : label;
  };

  const toggleExpanded = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href) ? prev.filter((h) => h !== href) : [...prev, href]
    );
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="w-[300px] sm:w-[350px] p-0 bg-white dark:bg-[var(--neutral-950)] border-e border-[var(--neutral-200)] dark:border-white/10"
      >
        <SheetHeader className="p-4 border-b border-[var(--neutral-100)] dark:border-white/10">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg font-bold text-[var(--neutral-900)] dark:text-white">
              {t("menu")}
            </SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange?.(false)}
              className="hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 transition-colors duration-200"
            >
              <HugeiconsIcon icon={Cancel01Icon} className="w-5 h-5" />
            </Button>
          </div>
        </SheetHeader>

        <nav className="flex flex-col p-4">
          {mainNavigation.map((item, index) => (
            <div
              key={item.href}
              className={cn(
                "border-b border-[var(--neutral-100)] dark:border-white/10",
                "animate-fade-in-up",
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleExpanded(item.href)}
                    className={cn(
                      "flex items-center justify-between w-full py-3.5 text-start font-medium",
                      "text-[var(--neutral-700)] dark:text-[var(--neutral-300)]",
                      "hover:text-[var(--neutral-900)] dark:hover:text-white",
                      "transition-colors duration-200",
                      item.featured && "text-[var(--burgundy-600)] dark:text-[var(--burgundy-400)]"
                    )}
                  >
                    {getNavLabel(item.label)}
                    <HugeiconsIcon
                      icon={ArrowDown01Icon}
                      className={cn(
                        "w-4 h-4 transition-transform duration-300",
                        expandedItems.includes(item.href) && "rotate-180"
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-300",
                      expandedItems.includes(item.href)
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    )}
                  >
                    <div className="ps-4 pb-3 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block py-2.5 px-3 text-sm rounded-lg",
                            "text-[var(--neutral-500)] dark:text-[var(--neutral-400)]",
                            "hover:text-[var(--neutral-900)] dark:hover:text-white",
                            "hover:bg-[var(--neutral-100)] dark:hover:bg-white/10",
                            "transition-all duration-200"
                          )}
                          onClick={() => onOpenChange(false)}
                        >
                          {getNavLabel(child.label)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "block py-3.5 font-medium",
                    "text-[var(--neutral-700)] dark:text-[var(--neutral-300)]",
                    "hover:text-[var(--neutral-900)] dark:hover:text-white",
                    "transition-colors duration-200",
                    item.featured && "text-[var(--burgundy-600)] dark:text-[var(--burgundy-400)]"
                  )}
                  onClick={() => onOpenChange(false)}
                >
                  {getNavLabel(item.label)}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 start-0 end-0 p-4 border-t border-[var(--neutral-100)] dark:border-white/10 bg-[var(--neutral-50)] dark:bg-[var(--neutral-900)]">
          <Button
            className={cn(
              "w-full",
              "bg-[var(--burgundy-600)] hover:bg-[var(--burgundy-700)]",
              "text-white font-medium",
              "transition-all duration-200",
              "btn-glow"
            )}
          >
            <HugeiconsIcon icon={LanguageCircleIcon} className="w-4 h-4 me-2" />
            {t("switchLanguage")}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
