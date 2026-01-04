// Auth Store - Zustand store for authentication state
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Cookies from "js-cookie";
import type { Customer } from "@/types/auth";
import {
  customerCreate,
  customerAccessTokenCreate,
  customerAccessTokenDelete,
  customerAccessTokenRenew,
  customerRecover,
  customerReset,
  customerResetByUrl,
  getCustomer,
  customerUpdate,
  updateCartBuyerIdentity,
} from "@/lib/shopify-customer";

// Cookie names
const ACCESS_TOKEN_COOKIE = "shopify_customer_token";
const EXPIRES_AT_COOKIE = "shopify_customer_token_expires";

interface AuthState {
  // State
  customer: Customer | null;
  accessToken: string | null;
  expiresAt: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  authModalOpen: boolean;
  authModalView: "login" | "register" | "forgot-password";

  // Computed
  isAuthenticated: boolean;

  // Actions
  initialize: () => Promise<void>;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (
    email: string,
    password: string,
    firstName?: string,
    lastName?: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  recoverPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (
    id: string,
    password: string,
    resetToken: string
  ) => Promise<{ success: boolean; error?: string }>;
  resetPasswordByUrl: (
    resetUrl: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (data: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    acceptsMarketing?: boolean;
  }) => Promise<{ success: boolean; error?: string }>;
  refreshCustomer: () => Promise<void>;
  associateCartWithCustomer: (cartId: string) => Promise<void>;

  // Modal actions
  openAuthModal: (view?: "login" | "register" | "forgot-password") => void;
  closeAuthModal: () => void;
  setAuthModalView: (view: "login" | "register" | "forgot-password") => void;

  // Internal
  setError: (error: string | null) => void;
  clearError: () => void;
}

// Helper to save token to cookies
function saveTokenToCookies(accessToken: string, expiresAt: string) {
  // Calculate expiry in days (tokens typically last ~2 weeks)
  const expiryDate = new Date(expiresAt);
  const daysUntilExpiry = Math.max(1, Math.ceil((expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

  Cookies.set(ACCESS_TOKEN_COOKIE, accessToken, {
    expires: daysUntilExpiry,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  Cookies.set(EXPIRES_AT_COOKIE, expiresAt, {
    expires: daysUntilExpiry,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

// Helper to clear token cookies
function clearTokenCookies() {
  Cookies.remove(ACCESS_TOKEN_COOKIE);
  Cookies.remove(EXPIRES_AT_COOKIE);
}

// Helper to get token from cookies
function getTokenFromCookies(): { accessToken: string | null; expiresAt: string | null } {
  return {
    accessToken: Cookies.get(ACCESS_TOKEN_COOKIE) || null,
    expiresAt: Cookies.get(EXPIRES_AT_COOKIE) || null,
  };
}

// Check if token is expired
function isTokenExpired(expiresAt: string | null): boolean {
  if (!expiresAt) return true;
  return new Date(expiresAt).getTime() < Date.now();
}

// Check if token is expiring soon (within 1 hour)
function isTokenExpiringSoon(expiresAt: string | null): boolean {
  if (!expiresAt) return true;
  const oneHour = 60 * 60 * 1000;
  return new Date(expiresAt).getTime() - Date.now() < oneHour;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      customer: null,
      accessToken: null,
      expiresAt: null,
      isLoading: false,
      isInitialized: false,
      error: null,
      authModalOpen: false,
      authModalView: "login",

      // Computed - we'll compute this based on state
      get isAuthenticated() {
        const state = get();
        return !!state.accessToken && !!state.customer && !isTokenExpired(state.expiresAt);
      },

      // Initialize auth state from cookies
      initialize: async () => {
        const { accessToken: storedToken, expiresAt: storedExpiry } = getTokenFromCookies();

        if (!storedToken || isTokenExpired(storedExpiry)) {
          clearTokenCookies();
          set({ isInitialized: true, customer: null, accessToken: null, expiresAt: null });
          return;
        }

        set({ isLoading: true });

        try {
          // Refresh token if expiring soon
          if (isTokenExpiringSoon(storedExpiry)) {
            const { accessToken: newToken, errors } = await customerAccessTokenRenew(storedToken);
            if (newToken) {
              saveTokenToCookies(newToken.accessToken, newToken.expiresAt);
              set({ accessToken: newToken.accessToken, expiresAt: newToken.expiresAt });
            }
          } else {
            set({ accessToken: storedToken, expiresAt: storedExpiry });
          }

          // Fetch customer data
          const token = get().accessToken || storedToken;
          const customer = await getCustomer(token);

          if (customer) {
            set({ customer, isLoading: false, isInitialized: true });
          } else {
            // Token invalid, clear everything
            clearTokenCookies();
            set({ customer: null, accessToken: null, expiresAt: null, isLoading: false, isInitialized: true });
          }
        } catch (error) {
          console.error("Auth initialization error:", error);
          clearTokenCookies();
          set({ customer: null, accessToken: null, expiresAt: null, isLoading: false, isInitialized: true });
        }
      },

      // Login
      login: async (email, password) => {
        set({ isLoading: true, error: null });

        try {
          const { accessToken, errors } = await customerAccessTokenCreate(email, password);

          if (errors.length > 0) {
            const errorMessage = errors[0].message || "Invalid email or password";
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }

          if (!accessToken) {
            set({ isLoading: false, error: "Invalid email or password" });
            return { success: false, error: "Invalid email or password" };
          }

          // Save token
          saveTokenToCookies(accessToken.accessToken, accessToken.expiresAt);
          set({ accessToken: accessToken.accessToken, expiresAt: accessToken.expiresAt });

          // Fetch customer data
          const customer = await getCustomer(accessToken.accessToken);

          set({
            customer,
            isLoading: false,
            authModalOpen: false,
          });

          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Login failed";
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Register
      register: async (email, password, firstName, lastName) => {
        set({ isLoading: true, error: null });

        try {
          // Create customer
          const { customer: newCustomer, errors: createErrors } = await customerCreate(
            email,
            password,
            firstName,
            lastName
          );

          if (createErrors.length > 0) {
            const errorMessage = createErrors[0].message || "Registration failed";
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }

          // Auto-login after registration
          const { accessToken, errors: loginErrors } = await customerAccessTokenCreate(email, password);

          if (loginErrors.length > 0 || !accessToken) {
            // Registration succeeded but login failed - still success
            set({ isLoading: false, authModalView: "login" });
            return { success: true };
          }

          // Save token and fetch full customer data
          saveTokenToCookies(accessToken.accessToken, accessToken.expiresAt);
          const customer = await getCustomer(accessToken.accessToken);

          set({
            customer,
            accessToken: accessToken.accessToken,
            expiresAt: accessToken.expiresAt,
            isLoading: false,
            authModalOpen: false,
          });

          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Registration failed";
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Logout
      logout: async () => {
        const { accessToken } = get();

        set({ isLoading: true });

        try {
          if (accessToken) {
            await customerAccessTokenDelete(accessToken);
          }
        } catch (error) {
          console.error("Logout error:", error);
        } finally {
          clearTokenCookies();
          set({
            customer: null,
            accessToken: null,
            expiresAt: null,
            isLoading: false,
            error: null,
          });
        }
      },

      // Refresh token
      refreshToken: async () => {
        const { accessToken } = get();
        if (!accessToken) return;

        try {
          const { accessToken: newToken, errors } = await customerAccessTokenRenew(accessToken);

          if (newToken) {
            saveTokenToCookies(newToken.accessToken, newToken.expiresAt);
            set({ accessToken: newToken.accessToken, expiresAt: newToken.expiresAt });
          } else if (errors.length > 0) {
            // Token refresh failed, logout
            await get().logout();
          }
        } catch (error) {
          console.error("Token refresh error:", error);
        }
      },

      // Password recovery
      recoverPassword: async (email) => {
        set({ isLoading: true, error: null });

        try {
          const { errors } = await customerRecover(email);

          if (errors.length > 0) {
            const errorMessage = errors[0].message || "Password recovery failed";
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }

          set({ isLoading: false });
          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Password recovery failed";
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Reset password with token
      resetPassword: async (id, password, resetToken) => {
        set({ isLoading: true, error: null });

        try {
          const { accessToken, errors } = await customerReset(id, password, resetToken);

          if (errors.length > 0) {
            const errorMessage = errors[0].message || "Password reset failed";
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }

          if (accessToken) {
            // Auto-login with new token
            saveTokenToCookies(accessToken.accessToken, accessToken.expiresAt);
            const customer = await getCustomer(accessToken.accessToken);

            set({
              customer,
              accessToken: accessToken.accessToken,
              expiresAt: accessToken.expiresAt,
              isLoading: false,
            });
          } else {
            set({ isLoading: false });
          }

          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Password reset failed";
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Reset password by URL
      resetPasswordByUrl: async (resetUrl, password) => {
        set({ isLoading: true, error: null });

        try {
          const { accessToken, errors } = await customerResetByUrl(resetUrl, password);

          if (errors.length > 0) {
            const errorMessage = errors[0].message || "Password reset failed";
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }

          if (accessToken) {
            saveTokenToCookies(accessToken.accessToken, accessToken.expiresAt);
            const customer = await getCustomer(accessToken.accessToken);

            set({
              customer,
              accessToken: accessToken.accessToken,
              expiresAt: accessToken.expiresAt,
              isLoading: false,
            });
          } else {
            set({ isLoading: false });
          }

          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Password reset failed";
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Update profile
      updateProfile: async (data) => {
        const { accessToken } = get();
        if (!accessToken) {
          return { success: false, error: "Not authenticated" };
        }

        set({ isLoading: true, error: null });

        try {
          const { customer: updatedCustomer, errors } = await customerUpdate(accessToken, data);

          if (errors.length > 0) {
            const errorMessage = errors[0].message || "Profile update failed";
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }

          // Refresh full customer data
          await get().refreshCustomer();
          set({ isLoading: false });
          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Profile update failed";
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      // Refresh customer data
      refreshCustomer: async () => {
        const { accessToken } = get();
        if (!accessToken) return;

        try {
          const customer = await getCustomer(accessToken);
          if (customer) {
            set({ customer });
          }
        } catch (error) {
          console.error("Customer refresh error:", error);
        }
      },

      // Associate cart with logged-in customer
      associateCartWithCustomer: async (cartId) => {
        const { accessToken } = get();
        if (!accessToken) return;

        try {
          await updateCartBuyerIdentity(cartId, accessToken);
        } catch (error) {
          console.error("Cart association error:", error);
        }
      },

      // Modal actions
      openAuthModal: (view = "login") => {
        set({ authModalOpen: true, authModalView: view, error: null });
      },

      closeAuthModal: () => {
        set({ authModalOpen: false, error: null });
      },

      setAuthModalView: (view) => {
        set({ authModalView: view, error: null });
      },

      // Error actions
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: "speedcubehub-auth",
      storage: createJSONStorage(() => ({
        getItem: () => null, // Don't persist to localStorage, use cookies for tokens
        setItem: () => {},
        removeItem: () => {},
      })),
      partialize: () => ({}), // Don't persist any state to localStorage
    }
  )
);

// Selector hooks for common use cases
export const useIsAuthenticated = () => {
  const { accessToken, customer, expiresAt } = useAuthStore();
  return !!accessToken && !!customer && !isTokenExpired(expiresAt);
};

export const useCustomer = () => useAuthStore((state) => state.customer);
export const useAuthLoading = () => useAuthStore((state) => state.isLoading);
export const useAuthError = () => useAuthStore((state) => state.error);
export const useAuthModal = () => useAuthStore((state) => ({
  isOpen: state.authModalOpen,
  view: state.authModalView,
  open: state.openAuthModal,
  close: state.closeAuthModal,
  setView: state.setAuthModalView,
}));
