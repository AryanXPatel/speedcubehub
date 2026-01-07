"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/stores/cart-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Delete02Icon, MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { ShopifyCart } from "@/lib/shopify";

type CartLineItem = ShopifyCart["lines"]["edges"][number]["node"];

interface CartItemProps {
  item: CartLineItem;
}

export function CartItem({ item }: CartItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editQuantity, setEditQuantity] = useState(item.quantity.toString());

  const { updateItem, removeItem, isUpdatingLine } = useCartStore();
  const isUpdating = isUpdatingLine === item.id;

  const { merchandise } = item;
  const product = merchandise.product;
  const imageUrl = merchandise.image?.url || product.images.edges[0]?.node.url;
  const imageAlt = merchandise.image?.altText || product.title;
  const price = parseFloat(merchandise.price.amount);
  const totalPrice = parseFloat(item.cost.totalAmount.amount);
  const currency = merchandise.price.currencyCode;

  // Get variant info (if not "Default Title")
  const variantInfo = merchandise.title !== "Default Title" ? merchandise.title : null;

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) {
      await removeItem(item.id);
    } else {
      await updateItem(item.id, newQuantity);
    }
  };

  const handleEditSubmit = async () => {
    const newQty = parseInt(editQuantity, 10);
    if (!isNaN(newQty) && newQty !== item.quantity) {
      await handleQuantityChange(newQty);
    }
    setIsEditing(false);
  };

  const formatPrice = (amount: number) => {
    return `${currency} ${amount.toLocaleString("en-AE", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className={`flex gap-3 py-4 ${isUpdating ? "opacity-60" : ""}`}>
      {/* Product Image */}
      <Link
        href={`/products/${product.handle}`}
        className="relative shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-muted"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt || product.title}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/products/${product.handle}`}
              className="font-medium text-sm text-foreground hover:text-primary transition-colors line-clamp-2"
            >
              {product.title}
            </Link>
            {variantInfo && (
              <p className="text-xs text-muted-foreground mt-0.5">{variantInfo}</p>
            )}
          </div>

          {/* Remove Button */}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => removeItem(item.id)}
            disabled={isUpdating}
            className="shrink-0 text-muted-foreground hover:text-destructive"
          >
            <HugeiconsIcon icon={Delete02Icon} className="size-4" />
          </Button>
        </div>

        {/* Price & Quantity */}
        <div className="flex items-end justify-between mt-2">
          {/* Quantity Controls */}
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={isUpdating}
              className="size-10 sm:size-7"
            >
              <HugeiconsIcon icon={MinusSignIcon} className="size-3.5" />
            </Button>

            {isEditing ? (
              <Input
                type="number"
                value={editQuantity}
                onChange={(e) => setEditQuantity(e.target.value)}
                onBlur={handleEditSubmit}
                onKeyDown={(e) => e.key === "Enter" && handleEditSubmit()}
                className="w-14 h-10 sm:w-12 sm:h-7 text-center text-sm px-1"
                min="0"
                autoFocus
              />
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="w-10 h-10 sm:w-8 sm:h-7 text-sm font-medium text-center"
                disabled={isUpdating}
              >
                {item.quantity}
              </button>
            )}

            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={isUpdating}
              className="size-10 sm:size-7"
            >
              <HugeiconsIcon icon={PlusSignIcon} className="size-3.5" />
            </Button>
          </div>

          {/* Line Price */}
          <div className="text-right">
            <p className="font-semibold text-sm">{formatPrice(totalPrice)}</p>
            {item.quantity > 1 && (
              <p className="text-xs text-muted-foreground">
                {formatPrice(price)} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
