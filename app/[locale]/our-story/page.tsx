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
    title: "Our Story | SpeedCubeHub",
    description: "Discover the journey of SpeedCubeHub - from passionate cubers to UAE's leading speedcube retailer. Our story, our passion, our community.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/our-story`,
    },
  };
}

export default async function OurStoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const timeline = [
    {
      year: "2020",
      title: "The Beginning",
      description: "What started as a personal passion for speedcubing grew into something bigger. Frustrated by the lack of authentic speedcubes in the UAE market, we decided to change that.",
    },
    {
      year: "2021",
      title: "First Steps",
      description: "We became official distributors for GAN and MoYu in the UAE. Started with a small inventory and big dreams, serving fellow cubers from our garage.",
    },
    {
      year: "2022",
      title: "Growing Community",
      description: "Launched our online store and expanded to carry over 30 brands. Started hosting local meetups and competitions, building the UAE cubing community.",
    },
    {
      year: "2023",
      title: "Going Big",
      description: "Moved to a proper warehouse facility. Introduced same-day Dubai delivery. Served our 2000th customer and counting.",
    },
    {
      year: "2024",
      title: "Today & Beyond",
      description: "Now serving 5000+ customers across UAE and GCC. Continuing to grow our selection, improve our service, and support the cubing community.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 bg-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[var(--neutral-900)] to-[var(--neutral-800)] text-white py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              From bedroom cubers to UAE's premier speedcube destination.
              This is our journey.
            </p>
          </div>
        </div>

        {/* Intro Section */}
        <div className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] mb-6 text-center">
                It All Started With a Cube
              </h2>
              <div className="prose prose-lg text-[var(--neutral-600)] space-y-6">
                <p>
                  Every great story starts with passion. For us, it was the satisfying click of a perfectly
                  aligned speedcube, the thrill of shaving milliseconds off our personal bests, and the
                  frustration of not being able to find quality cubes in the UAE.
                </p>
                <p>
                  Back in 2020, getting a good speedcube in Dubai meant waiting weeks for international
                  shipping, paying hefty customs fees, and hoping your cube wouldn't get damaged in transit.
                  We knew there had to be a better way.
                </p>
                <p>
                  So we did something about it. What started as importing cubes for ourselves and friends
                  quickly turned into SpeedCubeHub - a mission to give every UAE cuber access to the world's
                  best speedcubing equipment.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="bg-[var(--neutral-50)] py-16 md:py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] mb-12 text-center">
              Our Journey
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-[var(--burgundy-600)] text-white flex items-center justify-center font-bold text-lg shrink-0">
                        {item.year}
                      </div>
                      {index < timeline.length - 1 && (
                        <div className="w-0.5 h-full bg-[var(--burgundy-200)] mt-4" />
                      )}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-semibold text-[var(--neutral-900)] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[var(--neutral-600)]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Values Quote */}
        <div className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <blockquote className="text-2xl md:text-3xl font-medium text-[var(--neutral-900)] italic mb-6">
                "We don't just sell cubes. We're building a community of passionate
                speedcubers who push each other to be better."
              </blockquote>
              <p className="text-[var(--neutral-600)]">— The SpeedCubeHub Team</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-[var(--burgundy-50)] to-[var(--burgundy-100)] py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] mb-4">
              Be Part of Our Story
            </h2>
            <p className="text-[var(--neutral-600)] mb-8 max-w-xl mx-auto">
              Join thousands of UAE cubers who trust SpeedCubeHub for their speedcubing needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-8 py-3 bg-[var(--burgundy-600)] text-white rounded-lg font-medium hover:bg-[var(--burgundy-700)] transition-colors duration-200"
              >
                Shop Now
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-[var(--neutral-900)] border border-[var(--neutral-300)] rounded-lg font-medium hover:bg-[var(--neutral-50)] transition-colors duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
