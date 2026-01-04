import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";
import {
  Target01Icon,
  Award01Icon,
  UserGroupIcon,
  Globe02Icon,
  FavouriteIcon,
  Rocket01Icon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "About Us | SpeedCubeHub",
    description: "Learn about SpeedCubeHub - UAE's premier destination for competition-grade speedcubes. Our mission, values, and commitment to the cubing community.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/about`,
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const values = [
    {
      icon: Award01Icon,
      title: "Quality First",
      description: "We only stock 100% authentic products from authorized distributors. Every cube meets our quality standards.",
    },
    {
      icon: FavouriteIcon,
      title: "Community Focused",
      description: "Built by cubers, for cubers. We understand what speedcubers need because we are speedcubers ourselves.",
    },
    {
      icon: Rocket01Icon,
      title: "Fast Delivery",
      description: "Same-day Dubai delivery and express shipping across UAE. Your cubes shouldn't keep you waiting.",
    },
    {
      icon: UserGroupIcon,
      title: "Expert Support",
      description: "Our team knows cubes inside out. Get personalized recommendations and technical support.",
    },
  ];

  const stats = [
    { value: "5000+", label: "Happy Customers" },
    { value: "50+", label: "Brands Available" },
    { value: "4.9/5", label: "Average Rating" },
    { value: "24hrs", label: "Avg. Delivery Time" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 bg-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[var(--burgundy-600)] to-[var(--burgundy-800)] text-white py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              About SpeedCubeHub
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              UAE's premier destination for competition-grade speedcubes.
              Built by cubers, for cubers.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--burgundy-100)] mb-6">
                <HugeiconsIcon icon={Target01Icon} className="w-8 h-8 text-[var(--burgundy-600)]" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-[var(--neutral-600)] leading-relaxed">
                To provide the UAE's speedcubing community with authentic, high-quality puzzles
                and accessories at competitive prices. We believe everyone deserves access to
                the best cubing equipment, backed by expert knowledge and exceptional service.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-[var(--neutral-50)] py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[var(--burgundy-600)] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-[var(--neutral-600)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] text-center mb-12">
              Our Values
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[var(--burgundy-100)] mb-4">
                    <HugeiconsIcon icon={value.icon} className="w-7 h-7 text-[var(--burgundy-600)]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--neutral-900)] mb-2">
                    {value.title}
                  </h3>
                  <p className="text-[var(--neutral-600)]">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-[var(--neutral-50)] py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] text-center mb-12">
                Why Choose SpeedCubeHub?
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  "Official authorized dealer for GAN, MoYu, QiYi, and more",
                  "Same-day delivery in Dubai, express shipping UAE-wide",
                  "Competitive prices with regular deals and discounts",
                  "Expert team with speedcubing knowledge and experience",
                  "Hassle-free 7-day return policy",
                  "Secure payment options including Cash on Delivery",
                  "WhatsApp support for quick assistance",
                  "Carefully packaged to ensure safe delivery",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[var(--neutral-700)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] mb-4">
              Ready to Start Cubing?
            </h2>
            <p className="text-[var(--neutral-600)] mb-8 max-w-xl mx-auto">
              Browse our collection of premium speedcubes and find your perfect cube.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-3 bg-[var(--burgundy-600)] text-white rounded-lg font-medium hover:bg-[var(--burgundy-700)] transition-colors duration-200"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
