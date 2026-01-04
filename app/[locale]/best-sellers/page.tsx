import { Suspense } from "react";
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Best Sellers | SpeedCubeHub",
    description: "Shop our most popular speedcubes loved by UAE cubers. Top-rated GAN, MoYu, QiYi cubes with proven performance. Free UAE delivery.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/best-sellers`,
      languages: {
        en: "/en/best-sellers",
        ar: "/ar/best-sellers",
      },
    },
  };
}

export default async function BestSellersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  // Fetch all products
  const allProducts = await fetchProducts();

  // Sort by total sales / popularity - for now we'll use review count as a proxy
  // In production, this would come from Shopify analytics
  const bestSellers = [...allProducts].slice(0, 24);

  // Get price range
  const priceRange = getPriceRange(bestSellers.length > 0 ? bestSellers : allProducts);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <Suspense fallback={<BestSellersLoadingSkeleton />}>
          <ShopPageContent
            initialProducts={bestSellers.length > 0 ? bestSellers : allProducts}
            categories={categories}
            brands={brands}
            priceRange={priceRange}
            initialParams={{ sort: "bestselling" }}
            pageTitle="Best Sellers"
            pageDescription="Our most popular speedcubes loved by UAE cubers. Proven performance, trusted by the community."
            breadcrumbLabel="Best Sellers"
          />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function BestSellersLoadingSkeleton() {
  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="h-4 w-32 bg-[var(--neutral-100)] rounded animate-pulse mb-4" />
          <div className="h-10 w-64 bg-[var(--neutral-100)] rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="bg-white rounded-xl border border-[var(--neutral-200)] overflow-hidden">
              <div className="aspect-square bg-[var(--neutral-100)] animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-4 w-full bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-5 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
