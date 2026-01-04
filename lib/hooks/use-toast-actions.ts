"use client";

import { useCallback } from "react";
import { toast } from "sonner";
import { useCartStore } from "@/lib/stores/cart-store";
import { useWishlistStore } from "@/lib/stores/wishlist-store";
import type { Product } from "@/types";

// Cart actions with toast notifications
export function useCartWithToast() {
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateItem = useCartStore((state) => state.updateItem);

  const addToCart = useCallback(
    async (variantId: string, productName?: string, quantity = 1) => {
      const result = await addItem(variantId, quantity);

      if (result.success) {
        toast.success("Added to cart", {
          description: productName
            ? `${productName} has been added to your cart.`
            : "Item has been added to your cart.",
        });
      } else {
        toast.error("Failed to add item", {
          description: result.error || "Something went wrong. Please try again.",
        });
      }

      return result;
    },
    [addItem]
  );

  const removeFromCart = useCallback(
    async (lineId: string, productName?: string) => {
      const result = await removeItem(lineId);

      if (result.success) {
        toast.success("Removed from cart", {
          description: productName
            ? `${productName} has been removed from your cart.`
            : "Item has been removed from your cart.",
        });
      } else {
        toast.error("Failed to remove item", {
          description: result.error || "Something went wrong. Please try again.",
        });
      }

      return result;
    },
    [removeItem]
  );

  const updateCartItem = useCallback(
    async (lineId: string, quantity: number, productName?: string) => {
      const result = await updateItem(lineId, quantity);

      if (result.success && quantity > 0) {
        toast.success("Cart updated", {
          description: productName
            ? `${productName} quantity updated.`
            : "Cart has been updated.",
        });
      } else if (!result.success) {
        toast.error("Failed to update cart", {
          description: result.error || "Something went wrong. Please try again.",
        });
      }

      return result;
    },
    [updateItem]
  );

  return {
    addToCart,
    removeFromCart,
    updateCartItem,
  };
}

// Wishlist actions with toast notifications
export function useWishlistWithToast() {
  const addItem = useWishlistStore((state) => state.addItem);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = useWishlistStore((state) => state.isWishlisted);

  const toggleWishlist = useCallback(
    (product: Product, productName?: string) => {
      const wasWishlisted = isWishlisted(product.id);
      const name = productName || product.name;

      toggleItem(product);

      if (wasWishlisted) {
        toast.success("Removed from wishlist", {
          description: name
            ? `${name} has been removed from your wishlist.`
            : "Item has been removed from your wishlist.",
        });
      } else {
        toast.success("Added to wishlist", {
          description: name
            ? `${name} has been added to your wishlist.`
            : "Item has been added to your wishlist.",
        });
      }
    },
    [toggleItem, isWishlisted]
  );

  const addToWishlist = useCallback(
    (product: Product) => {
      if (!isWishlisted(product.id)) {
        addItem(product);
        toast.success("Added to wishlist", {
          description: `${product.name} has been added to your wishlist.`,
        });
      }
    },
    [addItem, isWishlisted]
  );

  const removeFromWishlist = useCallback(
    (productId: string, productName?: string) => {
      if (isWishlisted(productId)) {
        removeItem(productId);
        toast.success("Removed from wishlist", {
          description: productName
            ? `${productName} has been removed from your wishlist.`
            : "Item has been removed from your wishlist.",
        });
      }
    },
    [removeItem, isWishlisted]
  );

  return {
    toggleWishlist,
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
  };
}

// Generic toast helpers
export const showToast = {
  success: (title: string, description?: string) => {
    toast.success(title, { description });
  },
  error: (title: string, description?: string) => {
    toast.error(title, { description });
  },
  info: (title: string, description?: string) => {
    toast.info(title, { description });
  },
  warning: (title: string, description?: string) => {
    toast.warning(title, { description });
  },
  loading: (title: string, description?: string) => {
    return toast.loading(title, { description });
  },
  dismiss: (toastId?: string | number) => {
    toast.dismiss(toastId);
  },
  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    }
  ) => {
    return toast.promise(promise, messages);
  },
};
