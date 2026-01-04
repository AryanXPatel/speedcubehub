"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";
import { ArrowDown01Icon, ArrowUp01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const faqs = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        q: "How long does delivery take?",
        a: "We offer same-day delivery in Dubai (order by 2PM), 1-2 days for express, and 2-4 days for standard delivery across UAE. International shipping takes 5-14 days depending on location.",
      },
      {
        q: "Is shipping free?",
        a: "Yes! Shipping is free on all orders over AED 150. For orders under AED 150, standard shipping costs AED 15.",
      },
      {
        q: "Do you ship internationally?",
        a: "Yes, we ship to GCC countries and worldwide. International shipping rates are calculated at checkout based on destination and weight.",
      },
      {
        q: "How can I track my order?",
        a: "You'll receive a tracking link via email and WhatsApp once your order ships. You can also use our Track Order page with your order number.",
      },
    ],
  },
  {
    category: "Products",
    questions: [
      {
        q: "Are your products authentic?",
        a: "Yes, 100%! We are an official authorized dealer for GAN, MoYu, QiYi, and other major brands. All products come with manufacturer warranty.",
      },
      {
        q: "What's the difference between magnetic and non-magnetic cubes?",
        a: "Magnetic cubes have small magnets inside that help align the layers for more precise and stable turning. They're preferred by speedcubers for better control and accuracy.",
      },
      {
        q: "Which cube is best for beginners?",
        a: "We recommend the MoYu RS3M 2020 or GAN 356 RS for beginners. They're smooth, affordable, and perfect for learning. Check our Beginner collection!",
      },
      {
        q: "Do smart cubes need an app?",
        a: "Yes, smart cubes connect to companion apps via Bluetooth. GAN cubes use CubeStation app, and MoYu cubes use the MoYu app. Both are free to download.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What's your return policy?",
        a: "We offer 7-day hassle-free returns for unopened products in original packaging. Defective items can be returned for full refund or exchange.",
      },
      {
        q: "How do I start a return?",
        a: "Contact us via WhatsApp or email with your order number and reason for return. We'll guide you through the process and provide return instructions.",
      },
      {
        q: "How long do refunds take?",
        a: "Refunds are processed within 3-5 business days after we receive and inspect the returned item. The amount will be credited to your original payment method.",
      },
    ],
  },
  {
    category: "Payment",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept Cash on Delivery (COD), credit/debit cards (Visa, MasterCard), Apple Pay, and bank transfers.",
      },
      {
        q: "Is it safe to pay online?",
        a: "Absolutely! We use secure payment processing with SSL encryption. Your payment information is never stored on our servers.",
      },
      {
        q: "Can I pay in installments?",
        a: "Yes! We offer Tabby (Pay in 4) for orders over AED 200. Split your payment into 4 interest-free installments.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = searchQuery
    ? faqs.map((category) => ({
        ...category,
        questions: category.questions.filter(
          (q) =>
            q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.a.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter((category) => category.questions.length > 0)
    : faqs;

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
                Frequently Asked Questions
              </h1>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                Find answers to common questions about orders, shipping, products, and more.
              </p>
            </div>

            {/* Search */}
            <div className="relative mb-10">
              <HugeiconsIcon
                icon={Search01Icon}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--neutral-400)]"
              />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
              />
            </div>

            {/* FAQ Categories */}
            <div className="space-y-8">
              {filteredFaqs.map((category, catIndex) => (
                <div key={catIndex}>
                  <h2 className="text-lg font-semibold text-[var(--neutral-900)] mb-4">
                    {category.category}
                  </h2>
                  <div className="space-y-3">
                    {category.questions.map((faq, qIndex) => {
                      const itemId = `${catIndex}-${qIndex}`;
                      const isOpen = openItems.includes(itemId);

                      return (
                        <div
                          key={qIndex}
                          className="bg-[var(--neutral-50)] rounded-xl border border-[var(--neutral-200)] overflow-hidden"
                        >
                          <button
                            onClick={() => toggleItem(itemId)}
                            className="w-full flex items-center justify-between p-5 text-left"
                          >
                            <span className="font-medium text-[var(--neutral-900)] pr-4">
                              {faq.q}
                            </span>
                            <HugeiconsIcon
                              icon={isOpen ? ArrowUp01Icon : ArrowDown01Icon}
                              className="w-5 h-5 text-[var(--neutral-400)] shrink-0"
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 pt-0">
                              <p className="text-[var(--neutral-600)] leading-relaxed">
                                {faq.a}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredFaqs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-[var(--neutral-600)] mb-4">
                  No questions found matching "{searchQuery}"
                </p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-[var(--burgundy-600)] font-medium hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}

            {/* Contact CTA */}
            <div className="mt-12 text-center bg-gradient-to-br from-[var(--burgundy-50)] to-[var(--burgundy-100)] rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-3">
                Still Have Questions?
              </h2>
              <p className="text-[var(--neutral-600)] mb-6">
                Can't find what you're looking for? Our support team is here to help.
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
