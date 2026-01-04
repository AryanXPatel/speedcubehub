// Wishlist Store - Zustand store for wishlist functionality
// Uses localStorage for guests, syncs to Shopify customer metafields when logged in
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { WishlistItem } from "@/types/auth";
import type { Product } from "@/types";

const WISHLIST_STORAGE_KEY = "speedcubehub-wishlist";

// Metafield namespace and key for storing wishlist in Shopify
const WISHLIST_METAFIELD_NAMESPACE = "custom";
const WISHLIST_METAFIELD_KEY = "wishlist";

interface WishlistState {
  // State
  items: WishlistItem[];
  isLoading: boolean;
  isInitialized: boolean;
  isSyncing: boolean;

  // Computed
  count: number;

  // Actions
  initialize: () => void;
  addItem: (product: Product | WishlistItem) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product | WishlistItem) => void;
  clearWishlist: () => void;
  isWishlisted: (productId: string) => boolean;

  // Sync with Shopify (when logged in)
  syncWithShopify: (accessToken: string) => Promise<void>;
  loadFromShopify: (accessToken: string) => Promise<void>;
  saveToShopify: (accessToken: string) => Promise<void>;

  // Merge local and remote wishlists (on login)
  mergeWishlists: (remoteItems: WishlistItem[]) => void;
}

// Convert Product to WishlistItem
function productToWishlistItem(product: Product | WishlistItem): WishlistItem {
  // If it's already a WishlistItem format
  if ("productId" in product) {
    return product;
  }

  // Convert from Product type
  return {
    id: `wishlist-${product.id}`,
    productId: product.id,
    variantId: product.variantId,
    addedAt: new Date().toISOString(),
    name: product.name,
    image: product.image,
    price: product.price,
    slug: product.slug,
  };
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      // Initial state
      items: [],
      isLoading: false,
      isInitialized: false,
      isSyncing: false,

      // Computed
      get count() {
        return get().items.length;
      },

      // Initialize (called on app load)
      initialize: () => {
        set({ isInitialized: true });
      },

      // Add item to wishlist
      addItem: (product) => {
        const item = productToWishlistItem(product);

        set((state) => {
          // Check if already exists
          if (state.items.some((i) => i.productId === item.productId)) {
            return state;
          }

          return {
            items: [...state.items, item],
          };
        });
      },

      // Remove item from wishlist
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      // Toggle item in wishlist
      toggleItem: (product) => {
        const item = productToWishlistItem(product);
        const { isWishlisted, addItem, removeItem } = get();

        if (isWishlisted(item.productId)) {
          removeItem(item.productId);
        } else {
          addItem(product);
        }
      },

      // Clear all items
      clearWishlist: () => {
        set({ items: [] });
      },

      // Check if product is in wishlist
      isWishlisted: (productId) => {
        return get().items.some((item) => item.productId === productId);
      },

      // Sync with Shopify customer metafields
      syncWithShopify: async (accessToken) => {
        const { loadFromShopify, saveToShopify, mergeWishlists, items } = get();

        set({ isSyncing: true });

        try {
          // Load remote wishlist
          await loadFromShopify(accessToken);

          // If we have local items, merge and save
          if (items.length > 0) {
            await saveToShopify(accessToken);
          }
        } catch (error) {
          console.error("Wishlist sync error:", error);
        } finally {
          set({ isSyncing: false });
        }
      },

      // Load wishlist from Shopify customer metafields
      // Note: Customer metafield writes require Admin API, which is server-side only
      // For production, implement an API route at /api/wishlist that handles sync
      // The localStorage approach works well for MVP and persists across sessions
      loadFromShopify: async (accessToken) => {
        try {
          // This would call an API route like: await fetch('/api/wishlist')
          // The API route would use Admin API to read customer metafields
          console.log("Wishlist Shopify sync: Using localStorage (Admin API route needed for full sync)");
        } catch (error) {
          console.error("Failed to load wishlist from Shopify:", error);
        }
      },

      // Save wishlist to Shopify customer metafields
      // Note: Requires API route using Admin API - localStorage works for MVP
      saveToShopify: async (accessToken) => {
        try {
          // This would call an API route like: await fetch('/api/wishlist', { method: 'POST', body: JSON.stringify(items) })
          // The API route would use Admin API to update customer metafields
          console.log("Wishlist Shopify sync: Using localStorage (Admin API route needed for full sync)");
        } catch (error) {
          console.error("Failed to save wishlist to Shopify:", error);
        }
      },

      // Merge local and remote wishlists (deduplicate by productId)
      mergeWishlists: (remoteItems) => {
        set((state) => {
          const existingIds = new Set(state.items.map((i) => i.productId));
          const newItems = remoteItems.filter((i) => !existingIds.has(i.productId));

          return {
            items: [...state.items, ...newItems],
          };
        });
      },
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      // Only persist the items array
      partialize: (state) => ({ items: state.items }),
      // Rehydrate
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isInitialized = true;
        }
      },
    }
  )
);

// Selector hooks
export const useWishlist = () => useWishlistStore((state) => state.items);
export const useWishlistCount = () => useWishlistStore((state) => state.items.length);
export const useWishlistLoading = () => useWishlistStore((state) => state.isLoading);
export const useWishlistSyncing = () => useWishlistStore((state) => state.isSyncing);

// Check if specific product is wishlisted
export const useIsWishlisted = (productId: string) => {
  return useWishlistStore((state) => state.items.some((item) => item.productId === productId));
};

// Get wishlist item by product ID
export const useWishlistItem = (productId: string) => {
  return useWishlistStore((state) => state.items.find((item) => item.productId === productId));
};
