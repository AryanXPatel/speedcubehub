"use client";

import { useState } from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";
import {
  Search01Icon,
  DeliveryTruck01Icon,
  PackageIcon,
  CheckmarkCircle01Icon,
  Location01Icon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSearching(false);
    setSearched(true);
  };

  // Mock order data
  const mockOrder = {
    orderNumber: "#SCH-12345",
    status: "In Transit",
    estimatedDelivery: "Jan 5, 2026",
    items: [
      { name: "GAN 356 M Standard", qty: 1 },
      { name: "GAN Smart Timer", qty: 1 },
    ],
    timeline: [
      { status: "Order Placed", date: "Jan 2, 2026 - 10:30 AM", completed: true },
      { status: "Order Confirmed", date: "Jan 2, 2026 - 10:35 AM", completed: true },
      { status: "Dispatched", date: "Jan 2, 2026 - 2:00 PM", completed: true },
      { status: "In Transit", date: "Jan 3, 2026 - 9:00 AM", completed: true, current: true },
      { status: "Out for Delivery", date: "Expected Jan 5", completed: false },
      { status: "Delivered", date: "", completed: false },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 bg-white">
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
                Track Your Order
              </h1>
              <p className="text-[var(--neutral-600)]">
                Enter your order details below to see the current status of your shipment.
              </p>
            </div>

            {/* Search Form */}
            <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)] mb-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="orderNumber" className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                    Order Number
                  </label>
                  <input
                    type="text"
                    id="orderNumber"
                    required
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                    placeholder="e.g., #SCH-12345"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                    placeholder="Email used for order"
                  />
                </div>
                <Button type="submit" disabled={isSearching} className="w-full">
                  <HugeiconsIcon icon={Search01Icon} className="w-4 h-4 mr-2" />
                  {isSearching ? "Searching..." : "Track Order"}
                </Button>
              </form>
            </div>

            {/* Order Status Result (shown after search) */}
            {searched && (
              <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)]">
                {/* Order Summary */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--neutral-200)]">
                  <div>
                    <p className="text-sm text-[var(--neutral-500)]">Order Number</p>
                    <p className="text-lg font-semibold text-[var(--neutral-900)]">{mockOrder.orderNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[var(--neutral-500)]">Estimated Delivery</p>
                    <p className="text-lg font-semibold text-[var(--burgundy-600)]">{mockOrder.estimatedDelivery}</p>
                  </div>
                </div>

                {/* Current Status */}
                <div className="py-6 border-b border-[var(--neutral-200)]">
                  <div className="flex items-center gap-3 text-[var(--burgundy-600)]">
                    <HugeiconsIcon icon={DeliveryTruck01Icon} className="w-6 h-6" />
                    <span className="text-lg font-semibold">{mockOrder.status}</span>
                  </div>
                </div>

                {/* Timeline */}
                <div className="py-6">
                  <h3 className="font-medium text-[var(--neutral-900)] mb-6">Shipment Progress</h3>
                  <div className="space-y-0">
                    {mockOrder.timeline.map((item, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-4 h-4 rounded-full border-2 ${
                              item.completed
                                ? item.current
                                  ? "bg-[var(--burgundy-600)] border-[var(--burgundy-600)]"
                                  : "bg-green-500 border-green-500"
                                : "bg-white border-[var(--neutral-300)]"
                            }`}
                          />
                          {index < mockOrder.timeline.length - 1 && (
                            <div
                              className={`w-0.5 h-12 ${
                                item.completed ? "bg-green-500" : "bg-[var(--neutral-200)]"
                              }`}
                            />
                          )}
                        </div>
                        <div className="pb-6">
                          <p
                            className={`font-medium ${
                              item.current ? "text-[var(--burgundy-600)]" : "text-[var(--neutral-900)]"
                            }`}
                          >
                            {item.status}
                          </p>
                          <p className="text-sm text-[var(--neutral-500)]">{item.date || "—"}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Items */}
                <div className="pt-6 border-t border-[var(--neutral-200)]">
                  <h3 className="font-medium text-[var(--neutral-900)] mb-4">Items in this Order</h3>
                  <div className="space-y-3">
                    {mockOrder.items.map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[var(--neutral-200)] flex items-center justify-center">
                          <HugeiconsIcon icon={PackageIcon} className="w-5 h-5 text-[var(--neutral-500)]" />
                        </div>
                        <div>
                          <p className="font-medium text-[var(--neutral-900)]">{item.name}</p>
                          <p className="text-sm text-[var(--neutral-500)]">Qty: {item.qty}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Help Section */}
            <div className="mt-8 text-center">
              <p className="text-[var(--neutral-600)] mb-4">
                Can't find your order? Need help?
              </p>
              <Link
                href="/contact"
                className="text-[var(--burgundy-600)] font-medium hover:underline"
              >
                Contact Support →
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
