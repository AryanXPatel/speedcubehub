// Cart Store - Zustand store for shopping cart state
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Cookies from "js-cookie";
import type { ShopifyCart } from "@/lib/shopify";
import {
  createCart,
  getCart,
  addToCart,
  updateCartLines,
  removeFromCart,
} from "@/lib/shopify";
import { useAuthStore } from "./auth-store";

// Cookie name for cart ID
const CART_ID_COOKIE = "shopify_cart_id";
const CART_COOKIE_EXPIRY = 7; // days

// Helper to get cart ID from cookies
function getCartIdFromCookies(): string | null {
  return Cookies.get(CART_ID_COOKIE) || null;
}

// Helper to save cart ID to cookies
function saveCartIdToCookies(cartId: string) {
  Cookies.set(CART_ID_COOKIE, cartId, {
    expires: CART_COOKIE_EXPIRY,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

// Helper to clear cart ID cookie
function clearCartIdCookie() {
  Cookies.remove(CART_ID_COOKIE);
}

interface CartState {
  // State
  cart: ShopifyCart | null;
  cartId: string | null;
  isOpen: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  isAddingItem: string | null; // variantId being added
  isUpdatingLine: string | null; // lineId being updated
  error: string | null;

  // Computed getters
  totalQuantity: number;
  subtotal: number;
  checkoutUrl: string | null;

  // Actions
  initialize: () => Promise<void>;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<{ success: boolean; error?: string }>;
  updateItem: (lineId: string, quantity: number) => Promise<{ success: boolean; error?: string }>;
  removeItem: (lineId: string) => Promise<{ success: boolean; error?: string }>;
  clearCart: () => void;
  refreshCart: () => Promise<void>;

  // Internal
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Initial state
      cart: null,
      cartId: null,
      isOpen: false,
      isLoading: false,
      isInitialized: false,
      isAddingItem: null,
      isUpdatingLine: null,
      error: null,

      // Computed values
      get totalQuantity() {
        return get().cart?.totalQuantity || 0;
      },

      get subtotal() {
        const cart = get().cart;
        if (!cart) return 0;
        return parseFloat(cart.cost.subtotalAmount.amount);
      },

      get checkoutUrl() {
        return get().cart?.checkoutUrl || null;
      },

      // Initialize cart from cookies or create new
      initialize: async () => {
        const storedCartId = getCartIdFromCookies();

        if (storedCartId) {
          set({ isLoading: true });

          try {
            const existingCart = await getCart(storedCartId);

            if (existingCart) {
              // Cart is valid and has items
              set({
                cart: existingCart,
                cartId: existingCart.id,
                isLoading: false,
                isInitialized: true,
              });

              // Associate with customer if logged in
              const accessToken = useAuthStore.getState().accessToken;
              if (accessToken) {
                try {
                  const { updateCartBuyerIdentity } = await import("@/lib/shopify-customer");
                  await updateCartBuyerIdentity(existingCart.id, accessToken);
                } catch (e) {
                  console.error("Failed to associate cart with customer:", e);
                }
              }

              return;
            } else {
              // Cart no longer exists on Shopify (expired or deleted)
              console.log("[Cart] Stored cart no longer exists, clearing...");
              clearCartIdCookie();
              set({ isLoading: false, isInitialized: true, cart: null, cartId: null });
              return;
            }
          } catch (error) {
            // Network or API error - clear the invalid cart ID to prevent repeated failures
            console.error("Failed to load existing cart:", error);
            clearCartIdCookie();
            set({ isLoading: false, isInitialized: true, cart: null, cartId: null });
            return;
          }
        }

        set({ isLoading: false, isInitialized: true, cart: null, cartId: null });
      },

      // Cart drawer controls
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      // Add item to cart
      addItem: async (variantId, quantity = 1) => {
        set({ isAddingItem: variantId, error: null });

        try {
          let { cartId, cart } = get();

          // Create cart if doesn't exist
          if (!cartId || !cart) {
            const newCart = await createCart();
            cartId = newCart.id;
            cart = newCart;
            saveCartIdToCookies(cartId);
            set({ cartId, cart });
          }

          // Try to add item to cart
          try {
            const updatedCart = await addToCart(cartId, [
              { merchandiseId: variantId, quantity },
            ]);

            set({
              cart: updatedCart,
              isAddingItem: null,
              isOpen: true, // Open cart drawer on add
            });

            return { success: true };
          } catch (addError) {
            // If add fails, cart might be invalid - try to create a new one
            const errorMessage = addError instanceof Error ? addError.message : "";

            // Check if it's a cart-not-found type error
            if (errorMessage.includes("Cart") || errorMessage.includes("cart") || errorMessage.includes("not found")) {
              console.log("[Cart] Cart may be invalid, creating new cart...");
              clearCartIdCookie();

              // Create new cart and try again
              const newCart = await createCart();
              cartId = newCart.id;
              saveCartIdToCookies(cartId);

              const updatedCart = await addToCart(cartId, [
                { merchandiseId: variantId, quantity },
              ]);

              set({
                cart: updatedCart,
                cartId,
                isAddingItem: null,
                isOpen: true,
              });

              return { success: true };
            }

            // Re-throw other errors
            throw addError;
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Failed to add item";
          set({ isAddingItem: null, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Update item quantity
      updateItem: async (lineId, quantity) => {
        const { cartId, cart } = get();

        if (!cartId || !cart) {
          return { success: false, error: "No cart found" };
        }

        set({ isUpdatingLine: lineId, error: null });

        try {
          // If quantity is 0, remove the item
          if (quantity <= 0) {
            return get().removeItem(lineId);
          }

          const updatedCart = await updateCartLines(cartId, [
            { id: lineId, quantity },
          ]);

          set({ cart: updatedCart, isUpdatingLine: null });
          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Failed to update item";
          set({ isUpdatingLine: null, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Remove item from cart
      removeItem: async (lineId) => {
        const { cartId, cart } = get();

        if (!cartId || !cart) {
          return { success: false, error: "No cart found" };
        }

        set({ isUpdatingLine: lineId, error: null });

        try {
          const updatedCart = await removeFromCart(cartId, [lineId]);

          set({ cart: updatedCart, isUpdatingLine: null });
          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Failed to remove item";
          set({ isUpdatingLine: null, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Clear cart (creates new empty cart)
      clearCart: () => {
        clearCartIdCookie();
        set({ cart: null, cartId: null });
      },

      // Refresh cart data
      refreshCart: async () => {
        const { cartId } = get();

        if (!cartId) return;

        try {
          const cart = await getCart(cartId);

          if (cart) {
            set({ cart });
          } else {
            // Cart no longer exists
            clearCartIdCookie();
            set({ cart: null, cartId: null });
          }
        } catch (error) {
          console.error("Failed to refresh cart:", error);
        }
      },

      // Error handling
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: "speedcubehub-cart",
      storage: createJSONStorage(() => ({
        getItem: () => null, // Don't persist to localStorage
        setItem: () => {},
        removeItem: () => {},
      })),
      partialize: () => ({}), // Don't persist any state
    }
  )
);

// Selector hooks
export const useCart = () => useCartStore((state) => state.cart);
export const useCartOpen = () => useCartStore((state) => state.isOpen);
export const useCartLoading = () => useCartStore((state) => state.isLoading);
export const useCartError = () => useCartStore((state) => state.error);

export const useCartTotalQuantity = () => {
  const cart = useCartStore((state) => state.cart);
  return cart?.totalQuantity || 0;
};

export const useCartSubtotal = () => {
  const cart = useCartStore((state) => state.cart);
  return cart ? parseFloat(cart.cost.subtotalAmount.amount) : 0;
};

export const useCartCheckoutUrl = () => {
  const cart = useCartStore((state) => state.cart);
  return cart?.checkoutUrl || null;
};

export const useIsAddingToCart = (variantId?: string) => {
  const isAddingItem = useCartStore((state) => state.isAddingItem);
  if (!variantId) return !!isAddingItem;
  return isAddingItem === variantId;
};

export const useIsUpdatingCartLine = (lineId?: string) => {
  const isUpdatingLine = useCartStore((state) => state.isUpdatingLine);
  if (!lineId) return !!isUpdatingLine;
  return isUpdatingLine === lineId;
};

// Cart line items helper
export const useCartLines = () => {
  const cart = useCartStore((state) => state.cart);
  return cart?.lines.edges.map((edge) => edge.node) || [];
};
