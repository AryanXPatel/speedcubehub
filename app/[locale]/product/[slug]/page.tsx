import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductPageContent } from "@/components/product/product-page-content";
import { ProductPageSkeleton } from "@/components/product/product-page-skeleton";
import { fetchProductBySlug, fetchProducts } from "@/data/products";

// Revalidate the page every 60 seconds for ISR
export const revalidate = 60;

// Generate static params for all products and locales
export async function generateStaticParams() {
  const products = await fetchProducts();
  const locales = ["en", "ar"];

  return locales.flatMap((locale) =>
    products.map((product) => ({
      locale,
      slug: product.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | SpeedCubeHub",
    };
  }

  return {
    title: `${product.name} | SpeedCubeHub`,
    description: product.description || `Buy ${product.name} at SpeedCubeHub. Official ${product.brand.toUpperCase()} dealer in UAE. Same-day Dubai delivery available.`,
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}/product/${slug}`,
      languages: {
        en: `/en/product/${slug}`,
        ar: `/ar/product/${slug}`,
      },
    },
    openGraph: {
      title: `${product.name} | SpeedCubeHub`,
      description: product.description || `Buy ${product.name} at SpeedCubeHub`,
      images: [product.image],
      type: "website",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  // Fetch the product
  const product = await fetchProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Fetch related products (same category, excluding current product)
  const allProducts = await fetchProducts();
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <Suspense fallback={<ProductPageSkeleton />}>
          <ProductPageContent
            product={product}
            relatedProducts={relatedProducts}
          />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
