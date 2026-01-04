import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";
import {
  RefreshIcon,
  Clock01Icon,
  CheckmarkCircle01Icon,
  Cancel01Icon,
  PackageIcon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Returns & Exchanges | SpeedCubeHub",
    description: "Easy 7-day return policy on all speedcubes. Hassle-free exchanges and full refunds. Learn about our customer-friendly return process.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/returns`,
    },
  };
}

export default async function ReturnsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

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
                Returns & Exchanges
              </h1>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                Not satisfied? No problem. We offer hassle-free returns within 7 days of delivery.
              </p>
            </div>

            {/* Return Policy Highlights */}
            <div className="grid sm:grid-cols-3 gap-6 mb-12">
              <div className="bg-[var(--neutral-50)] rounded-2xl p-6 text-center border border-[var(--neutral-200)]">
                <div className="w-14 h-14 rounded-xl bg-[var(--burgundy-100)] flex items-center justify-center mx-auto mb-4">
                  <HugeiconsIcon icon={Clock01Icon} className="w-7 h-7 text-[var(--burgundy-600)]" />
                </div>
                <h3 className="font-semibold text-[var(--neutral-900)] mb-2">7-Day Returns</h3>
                <p className="text-sm text-[var(--neutral-600)]">Return within 7 days of delivery</p>
              </div>
              <div className="bg-[var(--neutral-50)] rounded-2xl p-6 text-center border border-[var(--neutral-200)]">
                <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <HugeiconsIcon icon={RefreshIcon} className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="font-semibold text-[var(--neutral-900)] mb-2">Free Exchanges</h3>
                <p className="text-sm text-[var(--neutral-600)]">Exchange for a different product</p>
              </div>
              <div className="bg-[var(--neutral-50)] rounded-2xl p-6 text-center border border-[var(--neutral-200)]">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <HugeiconsIcon icon={PackageIcon} className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-semibold text-[var(--neutral-900)] mb-2">Full Refund</h3>
                <p className="text-sm text-[var(--neutral-600)]">Original payment method</p>
              </div>
            </div>

            {/* Eligible Items */}
            <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)] mb-8">
              <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-6">
                What Can Be Returned?
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 text-green-600 mb-4">
                    <HugeiconsIcon icon={CheckmarkCircle01Icon} className="w-5 h-5" />
                    <span className="font-medium">Eligible for Return</span>
                  </div>
                  <ul className="space-y-3 text-[var(--neutral-600)]">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2"></span>
                      Unopened products in original packaging
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2"></span>
                      Defective or damaged items
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2"></span>
                      Wrong item received
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2"></span>
                      Items with manufacturing defects
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-red-600 mb-4">
                    <HugeiconsIcon icon={Cancel01Icon} className="w-5 h-5" />
                    <span className="font-medium">Not Eligible</span>
                  </div>
                  <ul className="space-y-3 text-[var(--neutral-600)]">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></span>
                      Used or opened lubes/accessories
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></span>
                      Items damaged by customer
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></span>
                      Items without original packaging
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></span>
                      Items purchased over 7 days ago
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Return Process */}
            <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)] mb-8">
              <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-6">
                How to Return
              </h2>

              <div className="space-y-6">
                {[
                  { step: "1", title: "Contact Us", desc: "Reach out via WhatsApp or email with your order number and reason for return" },
                  { step: "2", title: "Get Approval", desc: "We'll review and approve your return request within 24 hours" },
                  { step: "3", title: "Ship or Drop-off", desc: "Ship the item back or drop it off at our Dubai location" },
                  { step: "4", title: "Receive Refund", desc: "Get your refund within 3-5 business days after we receive the item" },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--burgundy-600)] text-white flex items-center justify-center font-bold shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-medium text-[var(--neutral-900)]">{item.title}</h3>
                      <p className="text-[var(--neutral-600)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <div className="text-center bg-gradient-to-br from-[var(--burgundy-50)] to-[var(--burgundy-100)] rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-3">
                Need to Start a Return?
              </h2>
              <p className="text-[var(--neutral-600)] mb-6">
                Contact our support team and we'll guide you through the process.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-[var(--burgundy-600)] text-white rounded-lg font-medium hover:bg-[var(--burgundy-700)] transition-colors duration-200"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
