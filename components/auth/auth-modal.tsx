"use client";

import { useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuthStore } from "@/lib/stores/auth-store";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";
import { ForgotPasswordForm } from "./forgot-password-form";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function AuthModal() {
  const {
    authModalOpen,
    authModalView,
    closeAuthModal,
    setAuthModalView,
    clearError,
  } = useAuthStore();

  // Clear errors when switching views
  useEffect(() => {
    clearError();
  }, [authModalView, clearError]);

  const getTitle = () => {
    switch (authModalView) {
      case "login":
        return "Welcome Back";
      case "register":
        return "Create Account";
      case "forgot-password":
        return "Reset Password";
      default:
        return "";
    }
  };

  const getSubtitle = () => {
    switch (authModalView) {
      case "login":
        return "Sign in to access your account and orders";
      case "register":
        return "Join SpeedCubeHub for faster checkout and exclusive deals";
      case "forgot-password":
        return "We'll help you get back into your account";
      default:
        return "";
    }
  };

  return (
    <Dialog open={authModalOpen} onOpenChange={(open) => !open && closeAuthModal()}>
        <DialogContent className="sm:max-w-[440px] p-0 gap-0 overflow-hidden" showCloseButton={false}>
        {/* Header with gradient accent */}
        <div className="relative">
          {/* Decorative gradient bar */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-primary/60" />

          <DialogHeader className="p-6 pb-0">
            <div className="flex items-start justify-between">
              <div className="space-y-1.5">
                <DialogTitle className="text-2xl font-bold tracking-tight">
                  {getTitle()}
                </DialogTitle>
                <p className="text-sm text-muted-foreground">
                  {getSubtitle()}
                </p>
              </div>
              <button
                onClick={closeAuthModal}
                className="rounded-full p-1.5 hover:bg-muted transition-colors -mr-1 -mt-1"
              >
                <HugeiconsIcon icon={Cancel01Icon} className="size-5 text-muted-foreground" />
              </button>
            </div>
          </DialogHeader>
        </div>

        {/* Content */}
        <div className="p-6 pt-6">
          {authModalView === "login" && (
            <LoginForm
              onForgotPassword={() => setAuthModalView("forgot-password")}
              onSwitchToRegister={() => setAuthModalView("register")}
            />
          )}
          {authModalView === "register" && (
            <RegisterForm
              onSwitchToLogin={() => setAuthModalView("login")}
            />
          )}
          {authModalView === "forgot-password" && (
            <ForgotPasswordForm
              onBackToLogin={() => setAuthModalView("login")}
            />
          )}
        </div>

        {/* Footer decoration */}
        <div className="px-6 pb-6">
          <div className="flex items-center gap-3 pt-4 border-t">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              Secure connection
            </div>
            <span className="text-muted-foreground/50">•</span>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Protected by Shopify
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
