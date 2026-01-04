"use client";

import { useCustomer } from "@/lib/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  ShoppingBag01Icon,
  PackageIcon,
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
  TruckIcon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import type { CustomerOrder } from "@/types/auth";

export default function OrdersPage() {
  const t = useTranslations("account");
  const customer = useCustomer();

  const orders = customer?.orders?.edges?.map((edge) => edge.node) || [];

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AE", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Format price
  const formatPrice = (amount: string, currency: string) => {
    return `${currency} ${parseFloat(amount).toLocaleString("en-AE", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;
  };

  // Get status icon and color
  const getStatusDisplay = (financialStatus: string, fulfillmentStatus: string) => {
    if (fulfillmentStatus === "FULFILLED") {
      return {
        icon: CheckmarkCircle02Icon,
        color: "text-green-600 bg-green-50",
        label: t("delivered"),
      };
    }
    if (fulfillmentStatus === "IN_TRANSIT" || fulfillmentStatus === "SHIPPED") {
      return {
        icon: TruckIcon,
        color: "text-blue-600 bg-blue-50",
        label: t("inTransit"),
      };
    }
    if (financialStatus === "PAID") {
      return {
        icon: PackageIcon,
        color: "text-amber-600 bg-amber-50",
        label: t("processing"),
      };
    }
    return {
      icon: Clock01Icon,
      color: "text-[var(--neutral-600)] bg-[var(--neutral-100)]",
      label: t("pending"),
    };
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--neutral-900)]">
          {t("ordersTitle")}
        </h1>
        <p className="text-[var(--neutral-600)] text-sm mt-1">
          {t("ordersSubtitle")}
        </p>
      </div>

      {orders.length === 0 ? (
        // Empty State
        <div className="bg-white rounded-2xl border border-[var(--neutral-200)] p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--neutral-100)] flex items-center justify-center mx-auto mb-4">
            <HugeiconsIcon icon={ShoppingBag01Icon} className="size-8 text-[var(--neutral-400)]" />
          </div>
          <h2 className="text-lg font-semibold text-[var(--neutral-900)] mb-2">
            {t("noOrders")}
          </h2>
          <p className="text-[var(--neutral-600)] mb-6 max-w-sm mx-auto">
            {t("noOrdersDescription")}
          </p>
          <Button asChild>
            <Link href="/shop">
              {t("startShopping")}
              <HugeiconsIcon icon={ArrowRight02Icon} className="size-4 ml-2" />
            </Link>
          </Button>
        </div>
      ) : (
        // Orders List
        <div className="space-y-4">
          {orders.map((order) => {
            const status = getStatusDisplay(order.financialStatus, order.fulfillmentStatus);
            const lineItems = order.lineItems?.edges?.map((edge) => edge.node) || [];

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-[var(--neutral-200)] overflow-hidden"
              >
                {/* Order Header */}
                <div className="p-4 md:p-6 border-b border-[var(--neutral-200)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <div className="space-y-0.5">
                      <p className="font-semibold text-[var(--neutral-900)]">
                        {t("orderNumber", { number: order.orderNumber })}
                      </p>
                      <p className="text-sm text-[var(--neutral-500)]">
                        {formatDate(order.processedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium", status.color)}>
                      <HugeiconsIcon icon={status.icon} className="size-4" />
                      {status.label}
                    </div>
                    <span className="font-semibold text-[var(--neutral-900)]">
                      {formatPrice(order.currentTotalPrice.amount, order.currentTotalPrice.currencyCode)}
                    </span>
                  </div>
                </div>

                {/* Order Items Preview */}
                <div className="p-4 md:p-6">
                  <div className="flex flex-wrap gap-3">
                    {lineItems.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="relative">
                        <div className="size-16 rounded-lg overflow-hidden bg-[var(--neutral-100)]">
                          {item.variant?.image?.url ? (
                            <Image
                              src={item.variant.image.url}
                              alt={item.title}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <HugeiconsIcon icon={PackageIcon} className="size-6 text-[var(--neutral-400)]" />
                            </div>
                          )}
                        </div>
                        {item.quantity > 1 && (
                          <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-[var(--neutral-900)] text-white text-xs font-medium rounded-full flex items-center justify-center">
                            {item.quantity}
                          </span>
                        )}
                      </div>
                    ))}
                    {lineItems.length > 4 && (
                      <div className="size-16 rounded-lg bg-[var(--neutral-100)] flex items-center justify-center">
                        <span className="text-sm font-medium text-[var(--neutral-600)]">
                          +{lineItems.length - 4}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Items Summary */}
                  <div className="mt-4 space-y-1">
                    {lineItems.slice(0, 2).map((item, idx) => (
                      <p key={idx} className="text-sm text-[var(--neutral-600)] truncate">
                        {item.quantity}x {item.title}
                        {item.variant?.title && item.variant.title !== "Default Title" && (
                          <span className="text-[var(--neutral-400)]"> - {item.variant.title}</span>
                        )}
                      </p>
                    ))}
                    {lineItems.length > 2 && (
                      <p className="text-sm text-[var(--neutral-500)]">
                        {t("andMoreItems", { count: lineItems.length - 2 })}
                      </p>
                    )}
                  </div>

                  {/* Tracking Info */}
                  {order.successfulFulfillments && order.successfulFulfillments.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-[var(--neutral-100)]">
                      {order.successfulFulfillments.map((fulfillment, idx) => (
                        fulfillment.trackingInfo && fulfillment.trackingInfo.length > 0 && (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <HugeiconsIcon icon={TruckIcon} className="size-4 text-[var(--neutral-500)]" />
                            <span className="text-[var(--neutral-600)]">
                              {fulfillment.trackingCompany}:
                            </span>
                            {fulfillment.trackingInfo[0].url ? (
                              <a
                                href={fulfillment.trackingInfo[0].url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[var(--brand-600)] hover:underline"
                              >
                                {fulfillment.trackingInfo[0].number}
                              </a>
                            ) : (
                              <span className="font-medium">{fulfillment.trackingInfo[0].number}</span>
                            )}
                          </div>
                        )
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
