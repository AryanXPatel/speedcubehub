import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CategoryPageContent } from "@/components/category/category-page-content";
import { fetchProducts, fetchProductsByCollectionHandle } from "@/data/products";
import { getCategoryBySlug, getAllCategorySlugs } from "@/data/categories";
import { getSubcategory, getAllSubcategorySlugs, type Subcategory } from "@/data/subcategories";
import { brands } from "@/data/brands";
import type { ShopSearchParams, ShopFilters } from "@/types/shop";
import type { Product } from "@/types";
import { getPriceRange, filterProducts } from "@/lib/shop-utils";

// Force dynamic rendering to avoid prerendering issues with client components
export const dynamic = "force-dynamic";

// Revalidate the page every 60 seconds for ISR
export const revalidate = 60;

// Generate static params for all category + subcategory combinations
export async function generateStaticParams() {
  const subcategorySlugs = getAllSubcategorySlugs();
  const locales = ["en", "ar"];

  return locales.flatMap((locale) =>
    subcategorySlugs.map(({ slug, subslug }) => ({
      locale,
      slug,
      subslug,
    }))
  );
}

/**
 * Build filter object from subcategory definition
 */
function buildFiltersFromSubcategory(subcategory: Subcategory): ShopFilters {
  const filters: ShopFilters = {};

  if (subcategory.filters.tags?.length) {
    filters.tags = subcategory.filters.tags;
  }
  if (subcategory.filters.vendor) {
    filters.vendor = subcategory.filters.vendor;
  }
  if (subcategory.filters.productType) {
    filters.productType = subcategory.filters.productType;
  }
  if (subcategory.filters.sizePattern) {
    filters.sizePattern = subcategory.filters.sizePattern;
  }

  return filters;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; subslug: string }>;
}): Promise<Metadata> {
  const { locale, slug, subslug } = await params;
  const category = getCategoryBySlug(slug);
  const subcategory = getSubcategory(slug, subslug);

  if (!category || !subcategory) {
    return {
      title: "Not Found | SpeedCubeHub",
    };
  }

  const t = await getTranslations({ locale, namespace: "category" });

  // Construct SEO-friendly title
  const metaTitle = `${subcategory.name} | ${category.name} | SpeedCubeHub UAE`;
  const metaDescription =
    subcategory.description ||
    `Shop ${subcategory.name} at SpeedCubeHub UAE. Fast delivery across Dubai and UAE.`;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/category/${slug}/${subslug}`,
      languages: {
        en: `/en/category/${slug}/${subslug}`,
        ar: `/ar/category/${slug}/${subslug}`,
      },
    },
    openGraph: {
      title: `${subcategory.name} - ${category.name}`,
      description: metaDescription,
      images: [category.image],
      type: "website",
    },
  };
}

export default async function SubcategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string; subslug: string }>;
  searchParams: Promise<ShopSearchParams>;
}) {
  const { locale, slug, subslug } = await params;
  const urlParams = await searchParams;

  // Enable static rendering
  setRequestLocale(locale);

  // Get the category and subcategory
  const category = getCategoryBySlug(slug);
  const subcategory = getSubcategory(slug, subslug);

  // Return 404 if not found
  if (!category || !subcategory) {
    notFound();
  }

  // Attempt to fetch products from Shopify collection first
  let categoryProducts: Product[] = [];
  let fromCollection = false;

  if (subcategory.collectionHandle) {
    categoryProducts = await fetchProductsByCollectionHandle(subcategory.collectionHandle);
    if (categoryProducts.length > 0) {
      fromCollection = true;
    }
  }

  // Fallback: If no collection handle or collection returned empty
  if (categoryProducts.length === 0) {
    const allProducts = await fetchProducts();
    const subcategoryFilters = buildFiltersFromSubcategory(subcategory);
    categoryProducts = filterProducts(allProducts, {
      category: slug,
      ...subcategoryFilters,
    });
  }

  // Get price range from filtered products for the filter slider
  const priceRange = getPriceRange(categoryProducts);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <Suspense fallback={<SubcategoryLoadingSkeleton />}>
          <CategoryPageContent
            category={category}
            subcategory={subcategory}
            initialProducts={categoryProducts}
            brands={brands}
            priceRange={priceRange}
            initialParams={urlParams}
            fromCollection={fromCollection}
          />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function SubcategoryLoadingSkeleton() {
  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Header skeleton */}
        <div className="mb-8">
          <div className="h-4 w-48 bg-[var(--neutral-100)] rounded animate-pulse mb-4" />
          <div className="h-12 w-72 bg-[var(--neutral-100)] rounded animate-pulse mb-2" />
          <div className="h-5 w-96 bg-[var(--neutral-100)] rounded animate-pulse" />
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
