"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useIsAuthenticated, useAuthStore, useCustomer } from "@/lib/stores/auth-store";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import {
  UserIcon,
  ShoppingBag01Icon,
  Location01Icon,
  FavouriteIcon,
  Settings02Icon,
  Logout03Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface AccountLayoutClientProps {
  children: React.ReactNode;
}

export function AccountLayoutClient({ children }: AccountLayoutClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("account");
  const isAuthenticated = useIsAuthenticated();
  const customer = useCustomer();
  const { logout, isInitialized, openAuthModal } = useAuthStore();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      openAuthModal("login");
      router.push("/");
    }
  }, [isInitialized, isAuthenticated, router, openAuthModal]);

  // Show loading while checking auth
  if (!isInitialized || !isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-spin">
            <svg className="size-8 text-primary" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const navItems = [
    { href: "/account", label: t("profile"), icon: UserIcon },
    { href: "/account/orders", label: t("orders"), icon: ShoppingBag01Icon },
    { href: "/account/addresses", label: t("addresses"), icon: Location01Icon },
    { href: "/wishlist", label: t("wishlist"), icon: FavouriteIcon },
  ];

  const isActive = (href: string) => {
    if (href === "/account") {
      return pathname === "/account";
    }
    return pathname.startsWith(href);
  };

  // Get user display name
  const displayName = customer?.firstName
    ? `${customer.firstName}${customer.lastName ? ` ${customer.lastName}` : ""}`
    : customer?.email?.split("@")[0] || "User";

  // Get user initials
  const initials = customer?.firstName && customer?.lastName
    ? `${customer.firstName[0]}${customer.lastName[0]}`.toUpperCase()
    : customer?.firstName?.[0]?.toUpperCase() || customer?.email?.[0]?.toUpperCase() || "U";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--neutral-50)]">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <aside className="w-full md:w-64 shrink-0">
              <div className="bg-white rounded-2xl border border-[var(--neutral-200)] overflow-hidden">
                {/* User Info */}
                <div className="p-6 border-b border-[var(--neutral-200)]">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-full bg-[var(--brand-100)] text-[var(--brand-600)] flex items-center justify-center text-lg font-semibold">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--neutral-900)] truncate">
                        {displayName}
                      </p>
                      <p className="text-sm text-[var(--neutral-500)] truncate">
                        {customer?.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="p-2">
                  {navItems.map((item) => {
                    const active = isActive(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium",
                          "transition-all duration-200",
                          active
                            ? "bg-[var(--brand-50)] text-[var(--brand-600)]"
                            : "text-[var(--neutral-600)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)]"
                        )}
                      >
                        <HugeiconsIcon icon={item.icon} className="size-5" />
                        {item.label}
                      </Link>
                    );
                  })}

                  <div className="border-t border-[var(--neutral-200)] my-2" />

                  <button
                    onClick={() => logout()}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium",
                      "text-[var(--neutral-600)] hover:bg-destructive/10 hover:text-destructive",
                      "transition-all duration-200"
                    )}
                  >
                    <HugeiconsIcon icon={Logout03Icon} className="size-5" />
                    {t("signOut")}
                  </button>
                </nav>
              </div>
            </aside>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {children}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
