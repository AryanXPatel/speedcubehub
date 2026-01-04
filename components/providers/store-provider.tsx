// Store Provider - Initializes all Zustand stores on app load
"use client";

import { useEffect, type ReactNode } from "react";
import { useAuthStore } from "@/lib/stores/auth-store";
import { useCartStore } from "@/lib/stores/cart-store";
import { useWishlistStore } from "@/lib/stores/wishlist-store";

interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const initializeAuth = useAuthStore((state) => state.initialize);
  const initializeCart = useCartStore((state) => state.initialize);
  const initializeWishlist = useWishlistStore((state) => state.initialize);
  const authIsInitialized = useAuthStore((state) => state.isInitialized);
  const accessToken = useAuthStore((state) => state.accessToken);
  const syncWishlistWithShopify = useWishlistStore((state) => state.syncWithShopify);

  // Initialize stores on mount
  useEffect(() => {
    const init = async () => {
      // Initialize auth first (loads customer from cookies)
      await initializeAuth();
      // Initialize cart (loads cart from cookies)
      await initializeCart();
      // Initialize wishlist (loads from localStorage)
      initializeWishlist();
    };

    init();
  }, [initializeAuth, initializeCart, initializeWishlist]);

  // Sync wishlist with Shopify when user logs in
  useEffect(() => {
    if (authIsInitialized && accessToken) {
      syncWishlistWithShopify(accessToken);
    }
  }, [authIsInitialized, accessToken, syncWishlistWithShopify]);

  return <>{children}</>;
}

export default StoreProvider;
