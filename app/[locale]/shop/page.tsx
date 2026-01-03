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
import type { ShopSearchParams } from "@/types/shop";
import { getPriceRange } from "@/lib/shop-utils";

// Revalidate the page every 60 seconds for ISR
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "shop" });

  return {
    title: `${t("title")} | SpeedCubeHub`,
    description: t("description"),
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/shop`,
      languages: {
        en: "/en/shop",
        ar: "/ar/shop",
      },
    },
  };
}

export default async function ShopPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<ShopSearchParams>;
}) {
  const { locale } = await params;
  const urlParams = await searchParams;

  // Enable static rendering
  setRequestLocale(locale);

  // Fetch all products
  const products = await fetchProducts();

  // Get price range from all products for the filter
  const priceRange = getPriceRange(products);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <Suspense fallback={<ShopLoadingSkeleton />}>
          <ShopPageContent
            initialProducts={products}
            categories={categories}
            brands={brands}
            priceRange={priceRange}
            initialParams={urlParams}
          />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function ShopLoadingSkeleton() {
  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Header skeleton */}
        <div className="mb-8">
          <div className="h-4 w-32 bg-[var(--neutral-100)] rounded animate-pulse mb-4" />
          <div className="h-10 w-64 bg-[var(--neutral-100)] rounded animate-pulse" />
        </div>

        <div className="flex gap-8">
          {/* Filters skeleton (desktop) */}
          <div className="hidden lg:block w-[280px] shrink-0">
            <div className="space-y-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-3">
                  <div className="h-5 w-24 bg-[var(--neutral-100)] rounded animate-pulse" />
                  <div className="space-y-2">
                    {[1, 2, 3].map((j) => (
                      <div
                        key={j}
                        className="h-8 bg-[var(--neutral-100)] rounded animate-pulse"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Products skeleton */}
          <div className="flex-1">
            {/* Controls skeleton */}
            <div className="flex items-center justify-between mb-6">
              <div className="h-5 w-40 bg-[var(--neutral-100)] rounded animate-pulse" />
              <div className="h-8 w-32 bg-[var(--neutral-100)] rounded animate-pulse" />
            </div>

            {/* Grid skeleton */}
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
      </div>
    </div>
  );
}
