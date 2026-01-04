import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ShopPageContent } from "@/components/shop/shop-page-content";
import { fetchProducts } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { getPriceRange } from "@/lib/shop-utils";
import type { SkillLevel } from "@/types/shop";

const skillLevels: { slug: string; name: string; description: string }[] = [
  {
    slug: "beginner",
    name: "Beginner Cubes",
    description: "Perfect for those just starting their speedcubing journey. Easy to turn, forgiving, and budget-friendly.",
  },
  {
    slug: "intermediate",
    name: "Intermediate Cubes",
    description: "Level up your times with magnetic cubes featuring adjustable tensions and smoother performance.",
  },
  {
    slug: "competition",
    name: "Competition Cubes",
    description: "Break world records with flagship cubes featuring MagLev systems, ball cores, and precision engineering.",
  },
];

// Generate static params for all skill levels
export function generateStaticParams() {
  return skillLevels.map((level) => ({
    level: level.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; level: string }>;
}): Promise<Metadata> {
  const { locale, level } = await params;
  const skillLevel = skillLevels.find((s) => s.slug === level);

  if (!skillLevel) {
    return {
      title: "Skill Level Not Found | SpeedCubeHub",
    };
  }

  return {
    title: `${skillLevel.name} | SpeedCubeHub`,
    description: skillLevel.description,
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/skill/${level}`,
      languages: {
        en: `/en/skill/${level}`,
        ar: `/ar/skill/${level}`,
      },
    },
  };
}

export default async function SkillLevelPage({
  params,
}: {
  params: Promise<{ locale: string; level: string }>;
}) {
  const { locale, level } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  // Find the skill level
  const skillLevel = skillLevels.find((s) => s.slug === level);

  if (!skillLevel) {
    notFound();
  }

  // Fetch all products
  const allProducts = await fetchProducts();

  // Filter products by skill level
  const filteredProducts = allProducts.filter(
    (p) => p.skillLevel?.toLowerCase() === level.toLowerCase()
  );

  // Get price range
  const priceRange = getPriceRange(filteredProducts.length > 0 ? filteredProducts : allProducts);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <Suspense fallback={<SkillLoadingSkeleton />}>
          <ShopPageContent
            initialProducts={filteredProducts.length > 0 ? filteredProducts : allProducts}
            categories={categories}
            brands={brands}
            priceRange={priceRange}
            initialParams={{ skill: level as SkillLevel }}
            pageTitle={skillLevel.name}
            pageDescription={skillLevel.description}
            breadcrumbLabel={skillLevel.name}
          />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function SkillLoadingSkeleton() {
  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Header skeleton */}
        <div className="mb-8">
          <div className="h-4 w-32 bg-[var(--neutral-100)] rounded animate-pulse mb-4" />
          <div className="h-10 w-64 bg-[var(--neutral-100)] rounded animate-pulse" />
        </div>

        {/* Products skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-[var(--neutral-200)] overflow-hidden"
            >
              <div className="aspect-square bg-[var(--neutral-100)] animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-3 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-4 w-full bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-3 w-20 bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="flex justify-between">
                  <div className="h-5 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                  <div className="h-8 w-8 bg-[var(--neutral-100)] rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
