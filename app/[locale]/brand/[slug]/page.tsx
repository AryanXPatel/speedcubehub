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

// Generate static params for all brands
export function generateStaticParams() {
  return brands.map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const brand = brands.find((b) => b.slug === slug);

  if (!brand) {
    return {
      title: "Brand Not Found | SpeedCubeHub",
    };
  }

  const t = await getTranslations({ locale, namespace: "brand" });

  return {
    title: `${brand.name} Cubes & Products | SpeedCubeHub`,
    description: `Shop authentic ${brand.name} speedcubes and accessories. Official UAE dealer with same-day Dubai delivery. Browse our complete ${brand.name} collection.`,
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/brand/${slug}`,
      languages: {
        en: `/en/brand/${slug}`,
        ar: `/ar/brand/${slug}`,
      },
    },
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  // Find the brand
  const brand = brands.find((b) => b.slug === slug);

  if (!brand) {
    notFound();
  }

  // Fetch all products
  const allProducts = await fetchProducts();

  // Filter products by brand
  const brandProducts = allProducts.filter(
    (p) => p.brand?.toLowerCase() === brand.name.toLowerCase()
  );

  // Get price range from brand products
  const priceRange = getPriceRange(brandProducts.length > 0 ? brandProducts : allProducts);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <Suspense fallback={<BrandLoadingSkeleton />}>
          <ShopPageContent
            initialProducts={brandProducts.length > 0 ? brandProducts : allProducts}
            categories={categories}
            brands={brands}
            priceRange={priceRange}
            initialParams={{ brand: brand.slug }}
            pageTitle={brand.name}
            pageDescription={`Explore our complete collection of ${brand.name} speedcubes and accessories. Official UAE dealer.`}
            breadcrumbLabel={brand.name}
          />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function BrandLoadingSkeleton() {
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
