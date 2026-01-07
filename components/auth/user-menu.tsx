"use client";

import { useRouter } from "next/navigation";
import { useAuthStore, useIsAuthenticated, useCustomer } from "@/lib/stores/auth-store";
import { useWishlistStore } from "@/lib/stores/wishlist-store";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  UserIcon,
  ShoppingBag01Icon,
  FavouriteIcon,
  Location01Icon,
  Logout03Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function UserMenu() {
  const router = useRouter();
  const isAuthenticated = useIsAuthenticated();
  const customer = useCustomer();
  const openAuthModal = useAuthStore((state) => state.openAuthModal);
  const logout = useAuthStore((state) => state.logout);
  const wishlistCount = useWishlistStore((state) => state.items.length);

  // Show sign in button when not authenticated
  if (!isAuthenticated) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => openAuthModal("login")}
        className="gap-2"
      >
        <HugeiconsIcon icon={UserIcon} className="size-5" />
        <span className="hidden sm:inline">Sign In</span>
      </Button>
    );
  }

  // Get user initials for avatar
  const getInitials = () => {
    if (customer?.firstName && customer?.lastName) {
      return `${customer.firstName[0]}${customer.lastName[0]}`.toUpperCase();
    }
    if (customer?.firstName) {
      return customer.firstName[0].toUpperCase();
    }
    if (customer?.email) {
      return customer.email[0].toUpperCase();
    }
    return "U";
  };

  // Get display name
  const getDisplayName = () => {
    if (customer?.firstName) {
      return customer.firstName;
    }
    if (customer?.displayName) {
      return customer.displayName;
    }
    return customer?.email?.split("@")[0] || "User";
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="inline-flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted transition-colors"
      >
        {/* Avatar */}
        <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold">
          {getInitials()}
        </div>
        <span className="hidden sm:inline text-sm font-medium">
          {getDisplayName()}
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-56">
        {/* User Info Header */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{customer?.displayName || getDisplayName()}</p>
              <p className="text-xs leading-none text-muted-foreground truncate">
                {customer?.email}
              </p>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Account Links */}
        <DropdownMenuItem
          onClick={() => router.push("/account")}
          className="cursor-pointer"
        >
          <HugeiconsIcon icon={UserIcon} className="size-4 mr-2" />
          My Account
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => router.push("/account/orders")}
          className="cursor-pointer"
        >
          <HugeiconsIcon icon={ShoppingBag01Icon} className="size-4 mr-2" />
          Order History
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => router.push("/wishlist")}
          className="cursor-pointer"
        >
          <HugeiconsIcon icon={FavouriteIcon} className="size-4 mr-2" />
          Wishlist
          {wishlistCount > 0 && (
            <span className="ml-auto text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
              {wishlistCount}
            </span>
          )}
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => router.push("/account/addresses")}
          className="cursor-pointer"
        >
          <HugeiconsIcon icon={Location01Icon} className="size-4 mr-2" />
          Addresses
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Logout */}
        <DropdownMenuItem
          onClick={() => logout()}
          className="cursor-pointer text-destructive focus:text-destructive"
        >
          <HugeiconsIcon icon={Logout03Icon} className="size-4 mr-2" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
