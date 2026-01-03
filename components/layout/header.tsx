"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  Search01Icon,
  UserIcon,
  FavouriteIcon,
  ShoppingCart01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";
import { mainNavigation } from "@/data/navigation";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const t = useTranslations("header");
  const tCommon = useTranslations("common");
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

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        "bg-white/80 dark:bg-[var(--neutral-950)]/80",
        "backdrop-blur-xl",
        "border-b border-[var(--neutral-200)] dark:border-white/10",
        "transition-all duration-300",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-[var(--neutral-100)] transition-colors duration-200"
            onClick={() => setMobileNavOpen(true)}
            aria-label={t("openMenu")}
          >
            <HugeiconsIcon icon={Menu01Icon} className="w-5 h-5" />
          </Button>

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="flex items-center gap-2">
              {/* Logo mark */}
              <div className="relative w-9 h-9 bg-[var(--neutral-900)] dark:bg-white rounded-lg flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                <span className="text-white dark:text-[var(--neutral-900)] font-bold text-sm tracking-tight">
                  SCH
                </span>
                {/* Hover glow */}
                <div className="absolute inset-0 bg-[var(--burgundy-500)] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </div>

              {/* Logo text */}
              <div className="hidden sm:block">
                <h1 className="font-bold text-lg text-[var(--neutral-900)] dark:text-white tracking-tight leading-none">
                  SPEEDCUBEHUB
                </h1>
                <p className="text-[10px] text-[var(--neutral-500)] dark:text-[var(--neutral-400)] tracking-[0.15em] mt-0.5">
                  {SITE_CONFIG.tagline.toUpperCase()}
                </p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-1">
              {mainNavigation.map((item) => (
                <NavigationMenuItem key={item.href}>
                  {item.children ? (
                    <>
                      <NavigationMenuTrigger
                        className={cn(
                          "text-sm font-medium px-3 py-2 rounded-lg",
                          "text-[var(--neutral-600)] hover:text-[var(--neutral-900)]",
                          "dark:text-[var(--neutral-400)] dark:hover:text-white",
                          "transition-colors duration-200",
                          "data-[state=open]:bg-[var(--neutral-100)] dark:data-[state=open]:bg-white/10",
                          item.featured && "text-[var(--burgundy-600)] dark:text-[var(--burgundy-400)]"
                        )}
                      >
                        {getNavLabel(item.label)}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid gap-1 p-3 w-52 bg-white dark:bg-[var(--neutral-900)] rounded-xl shadow-xl border border-[var(--neutral-200)] dark:border-white/10">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={child.href}
                                  className={cn(
                                    "block px-3 py-2.5 text-sm rounded-lg",
                                    "text-[var(--neutral-600)] hover:text-[var(--neutral-900)]",
                                    "dark:text-[var(--neutral-400)] dark:hover:text-white",
                                    "hover:bg-[var(--neutral-100)] dark:hover:bg-white/10",
                                    "transition-all duration-200"
                                  )}
                                >
                                  {getNavLabel(child.label)}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "nav-link",
                          "text-sm font-medium px-3 py-2 rounded-lg inline-flex items-center",
                          "text-[var(--neutral-600)] hover:text-[var(--neutral-900)]",
                          "dark:text-[var(--neutral-400)] dark:hover:text-white",
                          "transition-colors duration-200",
                          item.featured && "text-[var(--burgundy-600)] dark:text-[var(--burgundy-400)]"
                        )}
                      >
                        {getNavLabel(item.label)}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Search */}
            <div
              className={cn(
                "hidden sm:flex items-center",
                "transition-all duration-300 ease-out",
                searchFocused ? "w-48" : "w-10"
              )}
            >
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder={tCommon("search")}
                  className={cn(
                    "w-full h-10 ps-10 pe-3 rounded-lg",
                    "bg-transparent",
                    "border border-transparent",
                    "focus:bg-[var(--neutral-100)] dark:focus:bg-white/10",
                    "focus:border-[var(--neutral-200)] dark:focus:border-white/20",
                    "text-sm placeholder:text-[var(--neutral-400)]",
                    "outline-none transition-all duration-200",
                    !searchFocused && "cursor-pointer"
                  )}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
                <HugeiconsIcon
                  icon={Search01Icon}
                  className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--neutral-400)]"
                />
              </div>
            </div>

            {/* Language Switcher */}
            <div className="hidden lg:block">
              <LanguageSwitcher variant="icon" />
            </div>

            {/* Account */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 transition-colors duration-200"
              aria-label={t("account")}
            >
              <HugeiconsIcon icon={UserIcon} className="w-5 h-5 text-[var(--neutral-500)]" />
            </Button>

            {/* Wishlist */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 transition-colors duration-200"
              aria-label={t("wishlist")}
            >
              <HugeiconsIcon icon={FavouriteIcon} className="w-5 h-5 text-[var(--neutral-500)]" />
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 transition-colors duration-200"
              aria-label={t("cart")}
            >
              <HugeiconsIcon icon={ShoppingCart01Icon} className="w-5 h-5 text-[var(--neutral-500)]" />
              <span className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] px-1 bg-[var(--burgundy-600)] text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-badge">
                0
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav open={mobileNavOpen} onOpenChange={setMobileNavOpen} />
    </header>
  );
}
