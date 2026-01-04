import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Privacy Policy | SpeedCubeHub",
    description: "Learn how SpeedCubeHub collects, uses, and protects your personal information. Your privacy is important to us.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/privacy`,
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const lastUpdated = "January 1, 2025";

  const sections = [
    {
      title: "1. Information We Collect",
      content: `We collect information you provide directly to us, including:

• Personal Information: Name, email address, phone number, shipping address, and billing address when you create an account or place an order.
• Payment Information: Credit card details and payment method information (processed securely through our payment providers).
• Communication Data: Messages you send us through our contact form, WhatsApp, or email.
• Account Information: Username, password, order history, and wishlist items.

We also automatically collect certain information when you visit our website:
• Device information (browser type, operating system)
• IP address and approximate location
• Pages visited and time spent on our site
• Referring website or link`,
    },
    {
      title: "2. How We Use Your Information",
      content: `We use the information we collect to:

• Process and fulfill your orders
• Send order confirmations and shipping updates
• Respond to your inquiries and provide customer support
• Send promotional emails (with your consent)
• Improve our website and services
• Detect and prevent fraud
• Comply with legal obligations`,
    },
    {
      title: "3. Information Sharing",
      content: `We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:

• Service Providers: We share information with trusted third-party service providers who assist us in operating our website, processing payments, and delivering orders (e.g., shipping companies, payment processors).
• Legal Requirements: We may disclose information if required by law or in response to valid requests by public authorities.
• Business Transfers: In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity.`,
    },
    {
      title: "4. Data Security",
      content: `We implement industry-standard security measures to protect your personal information:

• SSL encryption for all data transmission
• Secure payment processing through certified payment gateways
• Regular security audits and updates
• Access controls and authentication for our systems

While we strive to protect your information, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security.`,
    },
    {
      title: "5. Cookies and Tracking",
      content: `We use cookies and similar tracking technologies to:

• Remember your preferences and login status
• Analyze website traffic and usage patterns
• Personalize your shopping experience
• Enable shopping cart functionality

You can control cookies through your browser settings. Disabling cookies may affect some website functionality.`,
    },
    {
      title: "6. Your Rights",
      content: `You have the right to:

• Access: Request a copy of the personal information we hold about you
• Correction: Request correction of inaccurate information
• Deletion: Request deletion of your personal information (subject to legal requirements)
• Opt-out: Unsubscribe from marketing communications at any time
• Data Portability: Request your data in a portable format

To exercise these rights, please contact us at privacy@speedcubehub.ae`,
    },
    {
      title: "7. Children's Privacy",
      content: `Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected such information, we will take steps to delete it.`,
    },
    {
      title: "8. International Transfers",
      content: `Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws. By using our services, you consent to such transfers.`,
    },
    {
      title: "9. Changes to This Policy",
      content: `We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date. We encourage you to review this policy periodically.`,
    },
    {
      title: "10. Contact Us",
      content: `If you have any questions about this Privacy Policy or our privacy practices, please contact us:

• Email: privacy@speedcubehub.ae
• Phone: +971 50 123 4567
• Address: Dubai, United Arab Emirates`,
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
              <h1 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-4">
                Privacy Policy
              </h1>
              <p className="text-[var(--neutral-600)]">
                Last updated: {lastUpdated}
              </p>
            </div>

            {/* Introduction */}
            <div className="prose prose-lg max-w-none mb-10">
              <p className="text-[var(--neutral-600)] leading-relaxed">
                SpeedCubeHub (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy.
                This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you visit our website speedcubehub.ae or make a purchase from us.
              </p>
            </div>

            {/* Sections */}
            <div className="space-y-10">
              {sections.map((section, index) => (
                <div key={index} className="border-b border-[var(--neutral-200)] pb-8 last:border-0">
                  <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-4">
                    {section.title}
                  </h2>
                  <div className="text-[var(--neutral-600)] leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Related Links */}
            <div className="mt-12 bg-[var(--neutral-50)] rounded-xl p-6 border border-[var(--neutral-200)]">
              <h3 className="font-semibold text-[var(--neutral-900)] mb-4">Related Policies</h3>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/terms"
                  className="text-[var(--burgundy-600)] hover:underline"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/refund"
                  className="text-[var(--burgundy-600)] hover:underline"
                >
                  Refund Policy
                </Link>
                <Link
                  href="/returns"
                  className="text-[var(--burgundy-600)] hover:underline"
                >
                  Returns Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
