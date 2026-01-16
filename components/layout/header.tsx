"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  Search01Icon,
  FavouriteIcon,
  ShoppingCart01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { mainNavigation } from "@/data/navigation";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { UserMenu } from "@/components/auth/user-menu";
import { useCartStore, useCartTotalQuantity } from "@/lib/stores/cart-store";
import { useWishlistStore } from "@/lib/stores/wishlist-store";
import { SearchDialog } from "@/components/shared/search-dialog";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const t = useTranslations("header");
  const tCommon = useTranslations("common");
  const tNav = useTranslations("navigation");

  // Store hooks
  const openCart = useCartStore((state) => state.openCart);
  const cartTotalQuantity = useCartTotalQuantity();
  const wishlistCount = useWishlistStore((state) => state.items.length);

  // Keyboard shortcut for search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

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
    "Puzzles": "puzzles",
    "Mirror Cubes": "mirrorCubes",
    "Skewb": "skewb",
    "Megaminx": "megaminx",
    "Pyraminx": "pyraminx",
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
            className="flex items-center gap-2 group"
          >
            {/* Logo Image */}
            <div className="relative h-9 w-auto">
              <Image
                src="/logo.png"
                alt="SpeedCubeHub"
                width={120}
                height={36}
                className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                style={{ width: 'auto', height: 36 }}
                priority
              />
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
          <div className="flex items-center gap-0.5 sm:gap-1">
            {/* Search Button - Mobile only */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 transition-colors duration-200"
              onClick={() => setSearchOpen(true)}
              aria-label={tCommon("search")}
            >
              <HugeiconsIcon icon={Search01Icon} className="w-5 h-5 text-[var(--neutral-500)]" />
            </Button>

            {/* Desktop Search with shortcut hint */}
            <button
              onClick={() => setSearchOpen(true)}
              className={cn(
                "hidden md:flex items-center gap-2 px-3 py-2 rounded-lg",
                "bg-[var(--neutral-100)] dark:bg-white/10",
                "text-sm text-[var(--neutral-400)]",
                "hover:bg-[var(--neutral-200)] dark:hover:bg-white/15",
                "transition-colors duration-200"
              )}
            >
              <HugeiconsIcon icon={Search01Icon} className="w-4 h-4" />
              <span>{tCommon("search")}</span>
              <kbd className="hidden lg:inline-flex ml-2 px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-white/10 rounded border border-[var(--neutral-200)] dark:border-white/20">
                ⌘K
              </kbd>
            </button>

            {/* Language Switcher */}
            <div className="hidden lg:block">
              <LanguageSwitcher variant="icon" />
            </div>

            {/* Account / User Menu */}
            <div className="hidden sm:block">
              <UserMenu />
            </div>

            {/* Wishlist */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 transition-colors duration-200 relative"
              aria-label={t("wishlist")}
              asChild
            >
              <Link href="/wishlist">
                <HugeiconsIcon icon={FavouriteIcon} className="w-5 h-5 text-[var(--neutral-500)]" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] px-1 bg-[var(--burgundy-600)] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </Link>
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 transition-colors duration-200"
              aria-label={t("cart")}
              onClick={openCart}
            >
              <HugeiconsIcon icon={ShoppingCart01Icon} className="w-5 h-5 text-[var(--neutral-500)]" />
              {cartTotalQuantity > 0 && (
                <span className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] px-1 bg-[var(--burgundy-600)] text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-badge">
                  {cartTotalQuantity > 99 ? "99+" : cartTotalQuantity}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav open={mobileNavOpen} onOpenChange={setMobileNavOpen} />

      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
