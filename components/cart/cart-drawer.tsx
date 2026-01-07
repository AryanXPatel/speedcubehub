"use client";

import { useCartStore, useCartLines, useCartTotalQuantity, useCartSubtotal, useCartCheckoutUrl } from "@/lib/stores/cart-store";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CartItem } from "./cart-item";
import {
  ShoppingCart01Icon,
  ArrowRight02Icon,
  Delete02Icon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

export function CartDrawer() {
  const { isOpen, closeCart, cart, isLoading, clearCart } = useCartStore();
  const lines = useCartLines();
  const totalQuantity = useCartTotalQuantity();
  const subtotal = useCartSubtotal();
  const checkoutUrl = useCartCheckoutUrl();

  const formatPrice = (amount: number) => {
    const currency = cart?.cost.subtotalAmount.currencyCode || "AED";
    return `${currency} ${amount.toLocaleString("en-AE", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;
  };

  const isEmpty = lines.length === 0;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="flex flex-col w-full sm:max-w-md p-0" showCloseButton={false}>
        {/* Header */}
        <SheetHeader className="px-4 py-4 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-lg font-semibold">
              <HugeiconsIcon icon={ShoppingCart01Icon} className="size-5" />
              Your Cart
              {totalQuantity > 0 && (
                <span className="text-sm font-normal text-muted-foreground">
                  ({totalQuantity} {totalQuantity === 1 ? "item" : "items"})
                </span>
              )}
            </SheetTitle>
            <button
              onClick={closeCart}
              className="rounded-full p-2.5 sm:p-1.5 hover:bg-muted transition-colors"
            >
              <svg className="size-5 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </SheetHeader>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            // Loading State
            <div className="flex flex-col items-center justify-center h-64 gap-3">
              <div className="animate-spin">
                <svg className="size-8 text-primary" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
              <p className="text-sm text-muted-foreground">Loading your cart...</p>
            </div>
          ) : isEmpty ? (
            // Empty State
            <div className="flex flex-col items-center justify-center h-full py-16 px-6 text-center">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                <HugeiconsIcon icon={ShoppingBag01Icon} className="size-10 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Your cart is empty</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Looks like you haven&apos;t added anything to your cart yet.
              </p>
              <Button onClick={closeCart} asChild>
                <Link href="/shop">
                  Start Shopping
                  <HugeiconsIcon icon={ArrowRight02Icon} className="size-4 ml-2" />
                </Link>
              </Button>
            </div>
          ) : (
            // Cart Items
            <div className="px-4 divide-y">
              {lines.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!isEmpty && !isLoading && (
          <SheetFooter className="border-t p-4 space-y-4 mt-auto bg-muted/30">
            {/* Subtotal */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              {checkoutUrl && (
                <Button
                  asChild
                  className="w-full h-11 font-semibold"
                >
                  <a href={checkoutUrl}>
                    Checkout
                    <HugeiconsIcon icon={ArrowRight02Icon} className="size-4 ml-2" />
                  </a>
                </Button>
              )}

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  className="flex-1 h-11 sm:h-10"
                  onClick={closeCart}
                  asChild
                >
                  <Link href="/shop">
                    Continue Shopping
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearCart}
                  className="size-11 sm:size-10 text-muted-foreground hover:text-destructive"
                  title="Clear cart"
                >
                  <HugeiconsIcon icon={Delete02Icon} className="size-4" />
                </Button>
              </div>
            </div>

            {/* Security Note */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground pt-2">
              <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              Secure checkout powered by Shopify
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
