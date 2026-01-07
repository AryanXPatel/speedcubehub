"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { LanguageCircleIcon, ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { locales, localeNames, type Locale } from "@/i18n/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "icon" | "full";
}

export function LanguageSwitcher({
  className,
  variant = "full",
}: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: Locale) => {
    // Remove current locale prefix and add new one
    const pathWithoutLocale = pathname.replace(`/${locale}`, "") || "/";
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  if (variant === "icon") {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            "inline-flex items-center justify-center rounded-lg w-11 h-11 sm:w-10 sm:h-10",
            "hover:bg-[var(--neutral-100)] dark:hover:bg-white/10",
            "transition-colors duration-200",
            "outline-none focus-visible:ring-2 focus-visible:ring-[var(--burgundy-500)]",
            className
          )}
          aria-label="Switch language"
        >
          <HugeiconsIcon
            icon={LanguageCircleIcon}
            className="w-5 h-5 text-[var(--neutral-500)]"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[140px]">
          {locales.map((loc) => (
            <DropdownMenuItem
              key={loc}
              onClick={() => switchLocale(loc)}
              className={cn(
                "cursor-pointer",
                locale === loc && "bg-[var(--neutral-100)] font-medium"
              )}
            >
              <span className={loc === "ar" ? "font-arabic" : ""}>
                {localeNames[loc]}
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg",
          "hover:bg-[var(--neutral-100)] dark:hover:bg-white/10",
          "transition-colors duration-200",
          "outline-none focus-visible:ring-2 focus-visible:ring-[var(--burgundy-500)]",
          className
        )}
      >
        <HugeiconsIcon
          icon={LanguageCircleIcon}
          className="w-4 h-4 text-[var(--neutral-500)]"
        />
        <span
          className={cn(
            "text-sm font-medium",
            locale === "ar" ? "font-arabic" : ""
          )}
        >
          {localeNames[locale]}
        </span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          className="w-3 h-3 text-[var(--neutral-400)]"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {locales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onClick={() => switchLocale(loc)}
            className={cn(
              "cursor-pointer",
              locale === loc && "bg-[var(--neutral-100)] font-medium"
            )}
          >
            <span className={loc === "ar" ? "font-arabic" : ""}>
              {localeNames[loc]}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
