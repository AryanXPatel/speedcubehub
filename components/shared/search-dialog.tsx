"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Image from "next/image";
import { Link, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Search01Icon, Cancel01Icon, ArrowRight01Icon, Loading03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { searchProductsQuery } from "@/lib/product-service";
import { formatPrice } from "@/lib/format";
import { StarRating } from "@/components/shared/star-rating";
import type { Product } from "@/types";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const t = useTranslations("common");
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced search function
  const performSearch = useCallback(async (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchProductsQuery(searchTerm);
      setSearchResults(results.slice(0, 8)); // Limit to 8 results
    } catch (error) {
      console.error("Search failed:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  // Debounce search input (300ms)
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (query.trim()) {
      setIsSearching(true);
      searchTimeoutRef.current = setTimeout(() => {
        performSearch(query);
      }, 300);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query, performSearch]);

  // Quick links when no search query
  const quickLinks = useMemo(() => [
    { label: "GAN Cubes", href: "/brand/gan" },
    { label: "MoYu Cubes", href: "/brand/moyu" },
    { label: "3x3 Cubes", href: "/shop?category=3x3-cubes" },
    { label: "Smart Cubes", href: "/shop?category=smart-cubes" },
    { label: "Hot Deals", href: "/deals" },
    { label: "New Arrivals", href: "/new-arrivals" },
  ], []);

  // Reset state when dialog opens/closes
  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [open]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const totalItems = searchResults.length || quickLinks.length;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % totalItems);
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + totalItems) % totalItems);
        break;
      case "Enter":
        e.preventDefault();
        if (searchResults.length > 0 && searchResults[selectedIndex]) {
          router.push(`/product/${searchResults[selectedIndex].slug}`);
          onOpenChange(false);
        } else if (!query && quickLinks[selectedIndex]) {
          router.push(quickLinks[selectedIndex].href);
          onOpenChange(false);
        } else if (query) {
          router.push(`/shop?search=${encodeURIComponent(query)}`);
          onOpenChange(false);
        }
        break;
      case "Escape":
        onOpenChange(false);
        break;
    }
  }, [searchResults, selectedIndex, query, quickLinks, router, onOpenChange]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchResults]);

  const handleProductClick = (product: Product) => {
    router.push(`/product/${product.slug}`);
    onOpenChange(false);
  };

  const handleQuickLinkClick = (href: string) => {
    router.push(href);
    onOpenChange(false);
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />

      {/* Dialog */}
      <div className="fixed left-1/2 top-[15%] z-50 w-full max-w-2xl -translate-x-1/2 px-4">
        <div
          className="bg-white dark:bg-[var(--neutral-900)] rounded-2xl shadow-2xl border border-[var(--neutral-200)] dark:border-white/10 overflow-hidden"
          onKeyDown={handleKeyDown}
        >
          {/* Search Input */}
          <div className="relative border-b border-[var(--neutral-200)] dark:border-white/10">
            <HugeiconsIcon
              icon={Search01Icon}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--neutral-400)]"
            />
            <input
              type="text"
              placeholder={t("searchPlaceholder") || "Search products..."}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-12 text-lg bg-transparent outline-none placeholder:text-[var(--neutral-400)]"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-[var(--neutral-100)] dark:hover:bg-white/10 rounded-full transition-colors"
              >
                <HugeiconsIcon icon={Cancel01Icon} className="w-4 h-4 text-[var(--neutral-400)]" />
              </button>
            )}
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {query ? (
              isSearching ? (
                <div className="p-8 text-center">
                  <HugeiconsIcon
                    icon={Loading03Icon}
                    className="w-6 h-6 mx-auto text-[var(--neutral-400)] animate-spin"
                  />
                  <p className="mt-2 text-sm text-[var(--neutral-500)]">
                    Searching...
                  </p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="p-2">
                  <p className="px-3 py-2 text-xs font-medium text-[var(--neutral-400)] uppercase tracking-wide">
                    Products ({searchResults.length})
                  </p>
                  {searchResults.map((product, index) => (
                    <button
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      className={cn(
                        "w-full flex items-center gap-4 p-3 rounded-xl transition-colors text-left",
                        selectedIndex === index
                          ? "bg-[var(--burgundy-50)] dark:bg-[var(--burgundy-900)]/20"
                          : "hover:bg-[var(--neutral-50)] dark:hover:bg-white/5"
                      )}
                    >
                      {/* Product Image */}
                      <div className="w-14 h-14 rounded-lg bg-[var(--neutral-100)] dark:bg-white/10 overflow-hidden shrink-0">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-[var(--neutral-900)] dark:text-white truncate">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-semibold text-[var(--burgundy-600)]">
                            {formatPrice(product.price, product.currency)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-[var(--neutral-400)] line-through">
                              {formatPrice(product.originalPrice, product.currency)}
                            </span>
                          )}
                          <span className="text-[var(--neutral-300)]">·</span>
                          <StarRating rating={product.rating} size="sm" />
                        </div>
                      </div>

                      {/* Arrow */}
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        className={cn(
                          "w-5 h-5 transition-opacity",
                          selectedIndex === index ? "text-[var(--burgundy-600)] opacity-100" : "opacity-0"
                        )}
                      />
                    </button>
                  ))}

                  {/* Search All Link */}
                  <Link
                    href={`/shop?search=${encodeURIComponent(query)}`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center justify-center gap-2 p-3 mt-2 text-sm font-medium text-[var(--burgundy-600)] hover:bg-[var(--burgundy-50)] dark:hover:bg-[var(--burgundy-900)]/20 rounded-xl transition-colors"
                  >
                    View all results for &quot;{query}&quot;
                    <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <p className="text-[var(--neutral-500)]">
                    No products found for &quot;{query}&quot;
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => onOpenChange(false)}
                    className="inline-block mt-4 text-sm text-[var(--burgundy-600)] hover:underline"
                  >
                    Browse all products
                  </Link>
                </div>
              )
            ) : (
              <div className="p-4">
                <p className="px-3 py-2 text-xs font-medium text-[var(--neutral-400)] uppercase tracking-wide">
                  Quick Links
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {quickLinks.map((link, index) => (
                    <button
                      key={link.href}
                      onClick={() => handleQuickLinkClick(link.href)}
                      className={cn(
                        "flex items-center gap-2 p-3 rounded-xl transition-colors text-left",
                        selectedIndex === index
                          ? "bg-[var(--burgundy-50)] dark:bg-[var(--burgundy-900)]/20"
                          : "hover:bg-[var(--neutral-50)] dark:hover:bg-white/5"
                      )}
                    >
                      <span className="text-sm font-medium text-[var(--neutral-700)] dark:text-[var(--neutral-300)]">
                        {link.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer - hidden on mobile (touch devices don't use keyboard shortcuts) */}
          <div className="border-t border-[var(--neutral-200)] dark:border-white/10 px-4 py-3 hidden sm:flex items-center justify-between text-xs text-[var(--neutral-400)]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-[var(--neutral-100)] dark:bg-white/10 rounded text-[10px] font-mono">↑</kbd>
                <kbd className="px-1.5 py-0.5 bg-[var(--neutral-100)] dark:bg-white/10 rounded text-[10px] font-mono">↓</kbd>
                to navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-[var(--neutral-100)] dark:bg-white/10 rounded text-[10px] font-mono">↵</kbd>
                to select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-[var(--neutral-100)] dark:bg-white/10 rounded text-[10px] font-mono">esc</kbd>
                to close
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
