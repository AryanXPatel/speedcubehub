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
    title: "Hot Deals | SpeedCubeHub",
    description: "Grab these limited-time deals on premium speedcubes. Save big on GAN, MoYu, QiYi and more. Free UAE delivery on orders over AED 150.",
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/deals`,
      languages: {
        en: "/en/deals",
        ar: "/ar/deals",
      },
    },
  };
}

export default async function DealsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  // Fetch all products
  const allProducts = await fetchProducts();

  // Filter products that are on sale (have originalPrice higher than price)
  const dealProducts = allProducts.filter((p) => {
    const price = p.price ?? 0;
    const originalPrice = p.originalPrice ?? 0;
    return originalPrice > price;
  });

  // Get price range
  const priceRange = getPriceRange(dealProducts.length > 0 ? dealProducts : allProducts);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <Suspense fallback={<DealsLoadingSkeleton />}>
          <ShopPageContent
            initialProducts={dealProducts.length > 0 ? dealProducts : allProducts}
            categories={categories}
            brands={brands}
            priceRange={priceRange}
            initialParams={{}}
            pageTitle="Hot Deals"
            pageDescription="Grab these limited-time deals on premium speedcubes. Save big on your favorite brands!"
            breadcrumbLabel="Hot Deals"
          />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function DealsLoadingSkeleton() {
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
