"use client";

import { useWishlistStore } from "@/lib/stores/wishlist-store";
import { useCartStore } from "@/lib/stores/cart-store";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  FavouriteIcon,
  Delete02Icon,
  ShoppingCart01Icon,
  ArrowRight02Icon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";

export default function WishlistPage() {
  const t = useTranslations("wishlist");
  const tCommon = useTranslations("common");

  const { items, removeItem, clearWishlist } = useWishlistStore();
  const { addItem: addToCart, isAddingItem } = useCartStore();

  const handleAddToCart = async (variantId: string | undefined) => {
    if (!variantId) {
      console.warn("No variantId available");
      return;
    }
    await addToCart(variantId);
  };

  const formatPrice = (price: number | undefined) => {
    if (!price) return "";
    return `AED ${price.toLocaleString("en-AE", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--neutral-50)]">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <div className="bg-white border-b border-[var(--neutral-200)]">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center gap-3 mb-2">
              <HugeiconsIcon icon={FavouriteIcon} className="size-6 text-[var(--brand-600)]" />
              <h1 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)]">
                {t("title")}
              </h1>
            </div>
            <p className="text-[var(--neutral-600)]">
              {items.length === 0
                ? t("emptySubtitle")
                : t("subtitle", { count: items.length })}
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {items.length === 0 ? (
            // Empty State
            <div className="bg-white rounded-2xl border border-[var(--neutral-200)] p-8 sm:p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-[var(--neutral-100)] flex items-center justify-center mx-auto mb-6">
                <HugeiconsIcon icon={FavouriteIcon} className="size-10 text-[var(--neutral-400)]" />
              </div>
              <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-2">
                {t("emptyTitle")}
              </h2>
              <p className="text-[var(--neutral-600)] mb-6 max-w-md mx-auto">
                {t("emptyDescription")}
              </p>
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/shop">
                  <HugeiconsIcon icon={ShoppingBag01Icon} className="size-5 mr-2" />
                  {t("browseCubes")}
                </Link>
              </Button>
            </div>
          ) : (
            <>
              {/* Clear All Button */}
              <div className="flex justify-end mb-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearWishlist}
                  className="text-[var(--neutral-500)] hover:text-destructive"
                >
                  <HugeiconsIcon icon={Delete02Icon} className="size-4 mr-2" />
                  {t("clearAll")}
                </Button>
              </div>

              {/* Wishlist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      "group relative bg-white rounded-xl overflow-hidden",
                      "border border-[var(--neutral-200)]",
                      "transition-all duration-300",
                      "hover:border-[var(--neutral-300)]",
                      "hover:shadow-lg hover:shadow-black/[0.04]"
                    )}
                  >
                    {/* Image */}
                    <Link
                      href={`/product/${item.slug || item.productId}`}
                      className="relative aspect-square block bg-[var(--neutral-50)]"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name || "Product"}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <HugeiconsIcon icon={ShoppingBag01Icon} className="size-12 text-[var(--neutral-300)]" />
                        </div>
                      )}

                      {/* Remove Button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          removeItem(item.productId);
                        }}
                        className={cn(
                          "absolute top-2.5 end-2.5 p-2 rounded-full z-10",
                          "bg-white/90 backdrop-blur-sm",
                          "border border-[var(--neutral-200)]",
                          "opacity-0 group-hover:opacity-100",
                          "transition-all duration-200",
                          "hover:bg-destructive hover:border-destructive hover:text-white"
                        )}
                        aria-label={t("remove")}
                      >
                        <HugeiconsIcon icon={Delete02Icon} className="size-4" />
                      </button>
                    </Link>

                    {/* Content */}
                    <div className="p-4">
                      <Link href={`/product/${item.slug || item.productId}`}>
                        <h3 className="font-semibold text-[var(--neutral-900)] line-clamp-2 mb-2 hover:text-[var(--brand-600)] transition-colors">
                          {item.name || "Product"}
                        </h3>
                      </Link>

                      {item.price && (
                        <p className="text-lg font-bold text-[var(--brand-600)] mb-3">
                          {formatPrice(item.price)}
                        </p>
                      )}

                      <Button
                        className="w-full"
                        size="sm"
                        onClick={() => handleAddToCart(item.variantId)}
                        disabled={isAddingItem === item.variantId || !item.variantId}
                      >
                        {isAddingItem === item.variantId ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            {t("adding")}
                          </span>
                        ) : (
                          <>
                            <HugeiconsIcon icon={ShoppingCart01Icon} className="size-4 mr-2" />
                            {tCommon("addToCart")}
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping */}
              <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/shop">
                    {t("continueShopping")}
                    <HugeiconsIcon icon={ArrowRight02Icon} className="size-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
