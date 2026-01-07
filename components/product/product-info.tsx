"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import type { Product, ProductVariant } from "@/types";
import { cn } from "@/lib/utils";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { SITE_CONFIG } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ProductBadge } from "@/components/products/product-badge";
import { ProductRating } from "@/components/products/product-rating";
import { ProductTags } from "@/components/products/product-tags";
import { VariantSelector } from "@/components/product/variant-selector";
import { useCartStore, useIsAddingToCart, useCartCheckoutUrl } from "@/lib/stores/cart-store";
import { useWishlistStore } from "@/lib/stores/wishlist-store";
import { toast } from "sonner";
import {
  ShoppingCart01Icon,
  FavouriteIcon,
  Share01Icon,
  CheckmarkCircle01Icon,
  TruckDeliveryIcon,
  SecurityCheckIcon,
  MinusSignIcon,
  PlusSignIcon,
  WhatsappIcon,
  Loading03Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface ProductInfoProps {
  product: Product;
  className?: string;
}

export function ProductInfo({ product, className }: ProductInfoProps) {
  const t = useTranslations("product");
  const tCommon = useTranslations("common");
  const [quantity, setQuantity] = useState(1);

  // Track selected variant for products with options
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants?.[0] || null
  );

  // Get the active variant ID (selected or default)
  const activeVariantId = selectedVariant?.id || product.variantId;
  const activePrice = selectedVariant?.price || product.price;
  const activeCompareAtPrice = selectedVariant?.compareAtPrice || product.originalPrice;
  const isAvailable = selectedVariant ? selectedVariant.available : product.inStock;

  // Cart store
  const addItem = useCartStore((state) => state.addItem);
  const isAddingToCart = useIsAddingToCart(activeVariantId);
  const checkoutUrl = useCartCheckoutUrl();

  // Handle variant selection
  const handleVariantChange = useCallback((variant: ProductVariant) => {
    setSelectedVariant(variant);
  }, []);

  // Wishlist store
  const { items: wishlistItems, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  const isWishlisted = wishlistItems.some((item) => item.productId === product.id);

  const discount = activeCompareAtPrice && activeCompareAtPrice > activePrice
    ? calculateDiscount(activePrice, activeCompareAtPrice)
    : 0;

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + delta)));
  };

  const handleAddToCart = async () => {
    if (!activeVariantId) {
      toast.error("Please select product options");
      return;
    }

    const result = await addItem(activeVariantId, quantity);

    if (result.success) {
      toast.success(`Added ${quantity} ${quantity > 1 ? 'items' : 'item'} to cart`);
    } else {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  const handleBuyNow = async () => {
    if (!activeVariantId) {
      toast.error("Please select product options");
      return;
    }

    const result = await addItem(activeVariantId, quantity);

    if (result.success && checkoutUrl) {
      window.location.href = checkoutUrl;
    } else if (!result.success) {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  const handleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist(product);
      toast.success("Added to wishlist");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} at SpeedCubeHub!`,
        url: window.location.href,
      });
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in ${product.name} (${formatPrice(product.price, product.currency)})`
    );
    window.open(`https://wa.me/${SITE_CONFIG.whatsapp.replace(/\+/g, '')}?text=${message}`, "_blank");
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Badges */}
      {product.badges.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.badges.map((badge) => (
            <ProductBadge key={badge} badge={badge} />
          ))}
        </div>
      )}

      {/* Brand */}
      <div className="text-eyebrow text-[var(--neutral-500)]">
        {product.brand.toUpperCase()}
      </div>

      {/* Title */}
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--neutral-900)] tracking-tight leading-tight">
        {product.name}
      </h1>

      {/* Rating & Reviews */}
      <div className="flex items-center gap-4">
        <ProductRating
          rating={product.rating}
          reviewsCount={product.reviewsCount}
          size="md"
        />
        <button className="text-sm text-[var(--brand-600)] hover:text-[var(--brand-500)] font-medium transition-colors">
          {t("writeReview")}
        </button>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3 flex-wrap">
        <span className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)]">
          {formatPrice(activePrice, product.currency)}
        </span>
        {activeCompareAtPrice && discount > 0 && (
          <>
            <span className="text-lg text-[var(--neutral-400)] line-through">
              {formatPrice(activeCompareAtPrice, product.currency)}
            </span>
            <span className="text-sm font-semibold text-white bg-emerald-600 px-2 py-1 rounded">
              {t("savePercent", { percent: discount })}
            </span>
          </>
        )}
      </div>

      {/* Tags */}
      {product.tags.length > 0 && (
        <ProductTags tags={product.tags} maxVisible={6} />
      )}

      {/* Description */}
      {product.description && (
        <p className="text-[var(--neutral-600)] text-base leading-relaxed">
          {product.description}
        </p>
      )}

      {/* Variant Selector */}
      {product.options && product.options.length > 0 && (
        <VariantSelector
          product={product}
          onVariantChange={handleVariantChange}
        />
      )}

      {/* Divider */}
      <div className="h-px bg-[var(--neutral-200)]" />

      {/* Specs Preview */}
      {product.specs && product.specs.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {product.specs.slice(0, 3).map((spec, index) => (
            <div
              key={index}
              className={cn(
                "p-4 rounded-xl",
                "bg-[var(--neutral-50)]",
                "border border-[var(--neutral-100)]"
              )}
            >
              <div className="text-xs font-medium text-[var(--neutral-500)] uppercase tracking-wide mb-1">
                {spec.label}
              </div>
              <div className="text-sm font-semibold text-[var(--neutral-900)]">
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stock Status */}
      <div className="flex items-center gap-2">
        <HugeiconsIcon
          icon={CheckmarkCircle01Icon}
          className={cn(
            "w-5 h-5",
            isAvailable ? "text-emerald-600" : "text-[var(--neutral-400)]"
          )}
        />
        <span
          className={cn(
            "text-sm font-medium",
            isAvailable
              ? "text-emerald-600"
              : "text-[var(--neutral-500)]"
          )}
        >
          {isAvailable ? tCommon("inStock") : tCommon("outOfStock")}
        </span>
      </div>

      {/* Quantity & Add to Cart */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Quantity Selector */}
        <div className="flex items-center gap-1 border border-[var(--neutral-200)] rounded-xl p-1 w-fit">
          <button
            onClick={() => handleQuantityChange(-1)}
            disabled={quantity <= 1}
            className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center",
              "text-[var(--neutral-600)] hover:text-[var(--neutral-900)]",
              "hover:bg-[var(--neutral-100)] transition-colors",
              "disabled:opacity-40 disabled:cursor-not-allowed"
            )}
            aria-label={t("decreaseQuantity")}
          >
            <HugeiconsIcon icon={MinusSignIcon} className="w-4 h-4" />
          </button>
          <span className="w-12 text-center font-semibold text-[var(--neutral-900)]">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(1)}
            disabled={quantity >= 10}
            className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center",
              "text-[var(--neutral-600)] hover:text-[var(--neutral-900)]",
              "hover:bg-[var(--neutral-100)] transition-colors",
              "disabled:opacity-40 disabled:cursor-not-allowed"
            )}
            aria-label={t("increaseQuantity")}
          >
            <HugeiconsIcon icon={PlusSignIcon} className="w-4 h-4" />
          </button>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={!isAvailable || !activeVariantId || isAddingToCart}
          size="lg"
          className={cn(
            "w-full sm:flex-1 h-12 rounded-xl font-semibold",
            "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
            "text-white",
            "shadow-lg shadow-[var(--brand-600)]/20",
            "hover:shadow-xl hover:shadow-[var(--brand-600)]/25",
            "hover:-translate-y-0.5",
            "transition-all duration-200"
          )}
        >
          {isAddingToCart ? (
            <HugeiconsIcon icon={Loading03Icon} className="w-5 h-5 me-2 animate-spin" />
          ) : (
            <HugeiconsIcon icon={ShoppingCart01Icon} className="w-5 h-5 me-2" />
          )}
          {isAddingToCart ? "Adding..." : tCommon("addToCart")}
        </Button>
      </div>

      {/* Secondary Actions */}
      <div className="flex flex-wrap gap-3">
        {/* Buy Now */}
        <Button
          onClick={handleBuyNow}
          variant="outline"
          size="lg"
          disabled={!isAvailable || !activeVariantId || isAddingToCart}
          className={cn(
            "flex-1 h-12 rounded-xl font-semibold",
            "border-[var(--neutral-900)] text-[var(--neutral-900)]",
            "hover:bg-[var(--neutral-900)] hover:text-white",
            "transition-all duration-200"
          )}
        >
          {t("buyNow")}
        </Button>

        {/* Wishlist */}
        <Button
          onClick={handleWishlist}
          variant="outline"
          size="icon"
          className={cn(
            "h-12 w-12 rounded-xl",
            "border-[var(--neutral-200)]",
            isWishlisted
              ? "bg-[var(--brand-50)] border-[var(--brand-200)] text-[var(--brand-600)]"
              : "text-[var(--neutral-600)] hover:border-[var(--brand-200)] hover:text-[var(--brand-600)]",
            "transition-all duration-200"
          )}
          aria-label={tCommon("addToWishlist")}
        >
          <HugeiconsIcon
            icon={FavouriteIcon}
            className="w-5 h-5"
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </Button>

        {/* Share */}
        <Button
          onClick={handleShare}
          variant="outline"
          size="icon"
          className={cn(
            "h-12 w-12 rounded-xl",
            "border-[var(--neutral-200)]",
            "text-[var(--neutral-600)] hover:border-[var(--neutral-300)] hover:text-[var(--neutral-900)]",
            "transition-all duration-200"
          )}
          aria-label={t("share")}
        >
          <HugeiconsIcon icon={Share01Icon} className="w-5 h-5" />
        </Button>
      </div>

      {/* WhatsApp CTA */}
      <button
        onClick={handleWhatsApp}
        className={cn(
          "w-full flex items-center justify-center gap-2",
          "py-3 px-4 rounded-xl",
          "bg-emerald-50 border border-emerald-200",
          "text-emerald-700 font-medium text-sm",
          "hover:bg-emerald-100 hover:border-emerald-300",
          "transition-all duration-200"
        )}
      >
        <HugeiconsIcon icon={WhatsappIcon} className="w-5 h-5" />
        {t("askOnWhatsApp")}
      </button>

      {/* Shipping & Returns Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[var(--neutral-50)] rounded-xl border border-[var(--neutral-100)]">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-white border border-[var(--neutral-100)]">
            <HugeiconsIcon icon={TruckDeliveryIcon} className="w-4 h-4 text-[var(--neutral-600)]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[var(--neutral-900)]">
              {t("freeShipping")}
            </div>
            <div className="text-xs text-[var(--neutral-500)]">
              {t("freeShippingDesc")}
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-white border border-[var(--neutral-100)]">
            <HugeiconsIcon icon={SecurityCheckIcon} className="w-4 h-4 text-[var(--neutral-600)]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[var(--neutral-900)]">
              {t("warranty")}
            </div>
            <div className="text-xs text-[var(--neutral-500)]">
              {t("warrantyDesc")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
