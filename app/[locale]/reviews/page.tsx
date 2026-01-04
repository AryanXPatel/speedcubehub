import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";
import { StarIcon, QuoteDownIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { testimonials } from "@/data/testimonials";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Customer Reviews | SpeedCubeHub",
    description: "See what UAE speedcubers say about SpeedCubeHub. Read authentic reviews from our community of cubers.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/reviews`,
      languages: {
        en: "/en/reviews",
        ar: "/ar/reviews",
      },
    },
  };
}

export default async function ReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Page Header */}
            <div className="text-center mb-12 md:mb-16">
              <p className="text-sm font-semibold tracking-widest text-[var(--burgundy-600)] uppercase mb-3">
                Voice of the Community
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
                Customer Reviews
              </h1>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                See what UAE speedcubers say about their experience with SpeedCubeHub.
                Real reviews from real customers.
              </p>
            </div>

            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12 md:mb-16 py-8 border-y border-[var(--neutral-200)]">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)]">4.9</div>
                <div className="flex items-center justify-center gap-1 my-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <HugeiconsIcon
                      key={star}
                      icon={StarIcon}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <div className="text-sm text-[var(--neutral-500)]">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)]">5000+</div>
                <div className="text-sm text-[var(--neutral-500)] mt-2">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)]">98%</div>
                <div className="text-sm text-[var(--neutral-500)] mt-2">Would Recommend</div>
              </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="bg-[var(--neutral-50)] rounded-2xl p-6 border border-[var(--neutral-200)]"
                >
                  <HugeiconsIcon
                    icon={QuoteDownIcon}
                    className="w-8 h-8 text-[var(--burgundy-200)] mb-4"
                  />
                  <p className="text-[var(--neutral-700)] mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--burgundy-100)] flex items-center justify-center">
                      <span className="text-[var(--burgundy-600)] font-semibold">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-[var(--neutral-900)]">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-[var(--neutral-500)]">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <HugeiconsIcon
                        key={star}
                        icon={StarIcon}
                        className={`w-4 h-4 ${
                          star <= testimonial.rating
                            ? "text-amber-400 fill-amber-400"
                            : "text-[var(--neutral-300)]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-16 text-center">
              <div className="bg-gradient-to-br from-[var(--burgundy-50)] to-[var(--burgundy-100)] rounded-2xl p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] mb-4">
                  Ready to Join Our Community?
                </h2>
                <p className="text-[var(--neutral-600)] mb-6 max-w-xl mx-auto">
                  Experience why thousands of UAE cubers trust SpeedCubeHub for their speedcubing needs.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-8 py-3 bg-[var(--burgundy-600)] text-white rounded-lg font-medium hover:bg-[var(--burgundy-700)] transition-colors duration-200"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
