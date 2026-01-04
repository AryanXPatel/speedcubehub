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
    title: "Terms of Service | SpeedCubeHub",
    description: "Read the terms and conditions governing your use of SpeedCubeHub's website and services.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/terms`,
    },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const lastUpdated = "January 1, 2025";

  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `By accessing and using the SpeedCubeHub website (speedcubehub.ae), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.

These terms apply to all visitors, users, and customers of our website. We reserve the right to update or modify these terms at any time without prior notice.`,
    },
    {
      title: "2. Use of Website",
      content: `You agree to use our website only for lawful purposes and in a way that does not:

• Violate any applicable laws or regulations
• Infringe upon the rights of others
• Interfere with or disrupt the website's functionality
• Attempt to gain unauthorized access to our systems
• Transmit any malicious code or harmful content
• Engage in any fraudulent activity

We reserve the right to terminate your access to the website if you violate these terms.`,
    },
    {
      title: "3. Account Registration",
      content: `When you create an account with us, you agree to:

• Provide accurate, current, and complete information
• Maintain and update your information as needed
• Keep your password confidential and secure
• Accept responsibility for all activities under your account
• Notify us immediately of any unauthorized use

We may suspend or terminate accounts that violate these terms or are used for fraudulent purposes.`,
    },
    {
      title: "4. Products and Pricing",
      content: `We strive to provide accurate product information and pricing. However:

• Product images are for illustration purposes and may vary slightly from actual products
• Prices are subject to change without notice
• All prices are in UAE Dirhams (AED) unless otherwise stated
• We reserve the right to correct any pricing errors
• Limited-time offers and promotions are subject to availability

In case of a pricing error, we will contact you before processing your order.`,
    },
    {
      title: "5. Orders and Payment",
      content: `By placing an order, you agree that:

• You are at least 18 years old or have parental consent
• You have provided accurate billing and shipping information
• You authorize us to charge your payment method for the total order amount
• Your order constitutes an offer to purchase, which we may accept or decline

We accept various payment methods including credit/debit cards, Cash on Delivery (COD), and Apple Pay. All payments are processed securely through our payment partners.`,
    },
    {
      title: "6. Shipping and Delivery",
      content: `We offer various shipping options across UAE and internationally:

• Delivery times are estimates and not guaranteed
• We are not responsible for delays caused by customs, weather, or other factors beyond our control
• Risk of loss passes to you upon delivery
• Signature may be required for certain orders

Please refer to our Shipping Policy for detailed information on delivery options and costs.`,
    },
    {
      title: "7. Returns and Refunds",
      content: `Our return and refund policies are designed to be fair to both parties:

• Products may be returned within 7 days of delivery
• Items must be unused, in original packaging, and in resaleable condition
• Certain items (opened cubes, customized products) may not be eligible for return
• Refunds are processed to the original payment method

Please refer to our Returns Policy and Refund Policy for complete details.`,
    },
    {
      title: "8. Intellectual Property",
      content: `All content on this website is the property of SpeedCubeHub or its licensors:

• Website design, logos, and branding are our intellectual property
• Product names and images may be trademarks of their respective owners
• You may not copy, reproduce, or distribute our content without permission
• User-generated content (reviews, photos) grants us a license to use such content

Unauthorized use of our intellectual property may result in legal action.`,
    },
    {
      title: "9. User Reviews and Content",
      content: `By submitting reviews or other content, you agree that:

• Your content is accurate and based on genuine experience
• You will not submit false, misleading, or defamatory content
• You grant us a non-exclusive license to use, display, and distribute your content
• We may moderate or remove content that violates these terms

We reserve the right to reject or remove any content at our discretion.`,
    },
    {
      title: "10. Limitation of Liability",
      content: `To the fullest extent permitted by law:

• Our website and services are provided "as is" without warranties
• We are not liable for indirect, incidental, or consequential damages
• Our total liability is limited to the amount you paid for your order
• We are not responsible for third-party websites or services

This limitation applies to all claims, whether based on contract, tort, or otherwise.`,
    },
    {
      title: "11. Indemnification",
      content: `You agree to indemnify and hold SpeedCubeHub harmless from any claims, damages, or expenses arising from:

• Your violation of these terms
• Your use of our website or services
• Your violation of any rights of third parties
• Any content you submit to our website`,
    },
    {
      title: "12. Governing Law",
      content: `These Terms of Service are governed by the laws of the United Arab Emirates. Any disputes arising from these terms or your use of our website shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.`,
    },
    {
      title: "13. Contact Information",
      content: `If you have any questions about these Terms of Service, please contact us:

• Email: legal@speedcubehub.ae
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
                Terms of Service
              </h1>
              <p className="text-[var(--neutral-600)]">
                Last updated: {lastUpdated}
              </p>
            </div>

            {/* Introduction */}
            <div className="prose prose-lg max-w-none mb-10">
              <p className="text-[var(--neutral-600)] leading-relaxed">
                Welcome to SpeedCubeHub. These Terms of Service (&quot;Terms&quot;) govern your access to and use
                of our website, products, and services. Please read these terms carefully before using
                our website or making a purchase.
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
                  href="/privacy"
                  className="text-[var(--burgundy-600)] hover:underline"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/refund"
                  className="text-[var(--burgundy-600)] hover:underline"
                >
                  Refund Policy
                </Link>
                <Link
                  href="/shipping"
                  className="text-[var(--burgundy-600)] hover:underline"
                >
                  Shipping Policy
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
