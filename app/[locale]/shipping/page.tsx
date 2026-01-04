import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  TruckDeliveryIcon,
  Clock01Icon,
  Location01Icon,
  Cash01Icon,
  Package01Icon,
  Globe02Icon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Shipping Information | SpeedCubeHub",
    description: "Fast UAE delivery for all speedcubes. Same-day Dubai dispatch, free shipping on orders over AED 150. Learn about our shipping options.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/shipping`,
    },
  };
}

export default async function ShippingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const shippingOptions = [
    {
      icon: TruckDeliveryIcon,
      title: "Standard Delivery",
      time: "2-4 Business Days",
      price: "AED 15",
      description: "Reliable delivery across UAE",
      color: "blue",
    },
    {
      icon: Clock01Icon,
      title: "Express Delivery",
      time: "1-2 Business Days",
      price: "AED 25",
      description: "Priority handling and faster delivery",
      color: "amber",
    },
    {
      icon: Package01Icon,
      title: "Same-Day Dubai",
      time: "Same Day (Order by 2PM)",
      price: "AED 35",
      description: "Get it today! Dubai only",
      color: "green",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 bg-white">
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
                Shipping Information
              </h1>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                Fast, reliable delivery across the UAE. Free shipping on orders over AED 150.
              </p>
            </div>

            {/* Free Shipping Banner */}
            <div className="bg-gradient-to-r from-[var(--burgundy-600)] to-[var(--burgundy-700)] rounded-2xl p-6 md:p-8 text-white text-center mb-12">
              <HugeiconsIcon icon={TruckDeliveryIcon} className="w-12 h-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl font-bold mb-2">Free Shipping on Orders Over AED 150</h2>
              <p className="opacity-90">No minimum order for paid shipping options</p>
            </div>

            {/* Shipping Options */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {shippingOptions.map((option, index) => (
                <div
                  key={index}
                  className="bg-[var(--neutral-50)] rounded-2xl p-6 border border-[var(--neutral-200)] text-center"
                >
                  <div className={`w-14 h-14 rounded-xl bg-${option.color}-100 flex items-center justify-center mx-auto mb-4`}>
                    <HugeiconsIcon icon={option.icon} className={`w-7 h-7 text-${option.color}-600`} />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--neutral-900)] mb-1">
                    {option.title}
                  </h3>
                  <p className="text-[var(--burgundy-600)] font-medium mb-2">{option.time}</p>
                  <p className="text-2xl font-bold text-[var(--neutral-900)] mb-2">{option.price}</p>
                  <p className="text-sm text-[var(--neutral-500)]">{option.description}</p>
                </div>
              ))}
            </div>

            {/* Delivery Areas */}
            <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)] mb-12">
              <div className="flex items-center gap-3 mb-6">
                <HugeiconsIcon icon={Location01Icon} className="w-6 h-6 text-[var(--burgundy-600)]" />
                <h2 className="text-xl font-semibold text-[var(--neutral-900)]">Delivery Areas</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-[var(--neutral-900)] mb-3">Same-Day Delivery</h3>
                  <ul className="space-y-2 text-[var(--neutral-600)]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      Dubai (All areas)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      Sharjah (Select areas)
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-[var(--neutral-900)] mb-3">Standard & Express</h3>
                  <ul className="space-y-2 text-[var(--neutral-600)]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      All UAE Emirates
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      Abu Dhabi, Ajman, RAK, Fujairah, UAQ
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)] mb-12">
              <div className="flex items-center gap-3 mb-6">
                <HugeiconsIcon icon={Cash01Icon} className="w-6 h-6 text-[var(--burgundy-600)]" />
                <h2 className="text-xl font-semibold text-[var(--neutral-900)]">Payment Options</h2>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                {["Cash on Delivery", "Credit/Debit Card", "Apple Pay", "Bank Transfer"].map((method) => (
                  <div key={method} className="bg-white rounded-lg p-4 text-center border border-[var(--neutral-200)]">
                    <span className="text-sm font-medium text-[var(--neutral-700)]">{method}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* International Shipping */}
            <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)]">
              <div className="flex items-center gap-3 mb-4">
                <HugeiconsIcon icon={Globe02Icon} className="w-6 h-6 text-[var(--burgundy-600)]" />
                <h2 className="text-xl font-semibold text-[var(--neutral-900)]">International Shipping</h2>
              </div>
              <p className="text-[var(--neutral-600)] mb-4">
                We ship to GCC countries and worldwide! International shipping rates are calculated at checkout based on your location and order weight.
              </p>
              <ul className="text-[var(--neutral-600)] space-y-2">
                <li>• GCC Countries: 3-5 business days</li>
                <li>• Middle East: 5-7 business days</li>
                <li>• International: 7-14 business days</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
