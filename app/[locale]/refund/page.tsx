import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";
import {
  CheckmarkCircle01Icon,
  Cancel01Icon,
  Clock01Icon,
  CreditCardIcon,
  CustomerServiceIcon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Refund Policy | SpeedCubeHub",
    description: "Learn about SpeedCubeHub's refund policy. We want you to be completely satisfied with your purchase.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/refund`,
    },
  };
}

export default async function RefundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const lastUpdated = "January 1, 2025";

  const eligibleItems = [
    "Unopened products in original packaging",
    "Products with manufacturing defects",
    "Wrong items received",
    "Damaged items (reported within 24 hours of delivery)",
    "Products not matching description on website",
  ];

  const ineligibleItems = [
    "Opened or used speedcubes",
    "Products without original packaging",
    "Items damaged due to misuse or negligence",
    "Products purchased more than 7 days ago",
    "Gift cards and vouchers",
    "Customized or personalized items",
    "Items on final sale or clearance",
  ];

  const refundMethods = [
    {
      icon: CreditCardIcon,
      title: "Original Payment Method",
      description: "Credit/debit card refunds are processed to the same card used for purchase. Please allow 5-10 business days for the amount to reflect in your account.",
    },
    {
      icon: Clock01Icon,
      title: "Store Credit",
      description: "Opt for store credit and receive your refund instantly. Store credit never expires and can be used for any future purchase.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 bg-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[var(--burgundy-600)] to-[var(--burgundy-800)] text-white py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Refund Policy
            </h1>
            <p className="text-white/90 max-w-2xl mx-auto">
              Your satisfaction is our priority. If you&apos;re not happy with your purchase,
              we&apos;re here to help make it right.
            </p>
            <p className="text-white/60 text-sm mt-4">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>

        {/* Refund Timeline */}
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-bold text-[var(--neutral-900)] text-center mb-8">
              Refund Timeline
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-[var(--neutral-50)] rounded-xl border border-[var(--neutral-200)]">
                <div className="w-12 h-12 rounded-full bg-[var(--burgundy-100)] flex items-center justify-center mx-auto mb-4">
                  <span className="text-[var(--burgundy-600)] font-bold">1</span>
                </div>
                <h3 className="font-semibold text-[var(--neutral-900)] mb-2">Request Submitted</h3>
                <p className="text-sm text-[var(--neutral-600)]">
                  Contact us with your order details and reason for refund
                </p>
              </div>
              <div className="text-center p-6 bg-[var(--neutral-50)] rounded-xl border border-[var(--neutral-200)]">
                <div className="w-12 h-12 rounded-full bg-[var(--burgundy-100)] flex items-center justify-center mx-auto mb-4">
                  <span className="text-[var(--burgundy-600)] font-bold">2</span>
                </div>
                <h3 className="font-semibold text-[var(--neutral-900)] mb-2">Review & Approval</h3>
                <p className="text-sm text-[var(--neutral-600)]">
                  We review your request within 1-2 business days
                </p>
              </div>
              <div className="text-center p-6 bg-[var(--neutral-50)] rounded-xl border border-[var(--neutral-200)]">
                <div className="w-12 h-12 rounded-full bg-[var(--burgundy-100)] flex items-center justify-center mx-auto mb-4">
                  <span className="text-[var(--burgundy-600)] font-bold">3</span>
                </div>
                <h3 className="font-semibold text-[var(--neutral-900)] mb-2">Refund Processed</h3>
                <p className="text-sm text-[var(--neutral-600)]">
                  Refund issued within 3-5 business days after approval
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Eligible / Ineligible */}
        <div className="bg-[var(--neutral-50)] py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Eligible */}
              <div className="bg-white rounded-xl p-6 border border-[var(--neutral-200)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <HugeiconsIcon icon={CheckmarkCircle01Icon} className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--neutral-900)]">
                    Eligible for Refund
                  </h3>
                </div>
                <ul className="space-y-3">
                  {eligibleItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <HugeiconsIcon
                        icon={CheckmarkCircle01Icon}
                        className="w-5 h-5 text-green-500 shrink-0 mt-0.5"
                      />
                      <span className="text-[var(--neutral-700)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ineligible */}
              <div className="bg-white rounded-xl p-6 border border-[var(--neutral-200)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <HugeiconsIcon icon={Cancel01Icon} className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--neutral-900)]">
                    Not Eligible for Refund
                  </h3>
                </div>
                <ul className="space-y-3">
                  {ineligibleItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <HugeiconsIcon
                        icon={Cancel01Icon}
                        className="w-5 h-5 text-red-400 shrink-0 mt-0.5"
                      />
                      <span className="text-[var(--neutral-700)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Refund Methods */}
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-bold text-[var(--neutral-900)] text-center mb-8">
              Refund Methods
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {refundMethods.map((method, index) => (
                <div key={index} className="flex gap-4 p-6 bg-[var(--neutral-50)] rounded-xl border border-[var(--neutral-200)]">
                  <div className="w-12 h-12 rounded-xl bg-[var(--burgundy-100)] flex items-center justify-center shrink-0">
                    <HugeiconsIcon icon={method.icon} className="w-6 h-6 text-[var(--burgundy-600)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--neutral-900)] mb-2">
                      {method.title}
                    </h3>
                    <p className="text-sm text-[var(--neutral-600)]">
                      {method.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-[var(--neutral-50)] py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-6">
              Important Notes
            </h2>
            <div className="space-y-4 text-[var(--neutral-600)]">
              <p>
                <strong>Shipping Costs:</strong> Original shipping costs are non-refundable unless
                the return is due to our error (wrong item, defective product).
              </p>
              <p>
                <strong>Return Shipping:</strong> For eligible returns, we provide a prepaid return
                label within UAE. International customers are responsible for return shipping costs.
              </p>
              <p>
                <strong>Inspection:</strong> All returned items are inspected upon receipt. If the
                item doesn&apos;t meet our return criteria, we may decline the refund or charge a
                restocking fee.
              </p>
              <p>
                <strong>Partial Refunds:</strong> In some cases, a partial refund may be granted
                for items that are returned opened or with signs of use.
              </p>
              <p>
                <strong>COD Orders:</strong> Refunds for Cash on Delivery orders will be processed
                via bank transfer. Please provide your bank details when requesting a refund.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-2xl text-center">
            <div className="w-16 h-16 rounded-2xl bg-[var(--burgundy-100)] flex items-center justify-center mx-auto mb-6">
              <HugeiconsIcon icon={CustomerServiceIcon} className="w-8 h-8 text-[var(--burgundy-600)]" />
            </div>
            <h2 className="text-2xl font-bold text-[var(--neutral-900)] mb-4">
              Need Help With a Refund?
            </h2>
            <p className="text-[var(--neutral-600)] mb-8">
              Our customer support team is here to assist you with any refund-related questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-[var(--burgundy-600)] text-white rounded-lg font-medium hover:bg-[var(--burgundy-700)] transition-colors duration-200"
              >
                Contact Support
              </Link>
              <Link
                href="/returns"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-[var(--neutral-900)] border border-[var(--neutral-300)] rounded-lg font-medium hover:bg-[var(--neutral-50)] transition-colors duration-200"
              >
                View Returns Policy
              </Link>
            </div>
          </div>
        </div>

        {/* Related Links */}
        <div className="bg-[var(--neutral-50)] py-8">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link href="/terms" className="text-[var(--burgundy-600)] hover:underline">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-[var(--burgundy-600)] hover:underline">
                Privacy Policy
              </Link>
              <Link href="/shipping" className="text-[var(--burgundy-600)] hover:underline">
                Shipping Policy
              </Link>
              <Link href="/faq" className="text-[var(--burgundy-600)] hover:underline">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
