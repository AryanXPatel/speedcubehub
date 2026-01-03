// Revalidate the page every 60 seconds for ISR with Shopify data
export const revalidate = 60;

import { setRequestLocale } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { BrandMarquee } from "@/components/home/brand-marquee";
import { HotDealsSection } from "@/components/home/hot-deals-section";
import { NewArrivalsSection } from "@/components/home/new-arrivals-section";
import { BestSellersSection } from "@/components/home/best-sellers-section";
import { ShopBySkillSection } from "@/components/home/shop-by-skill-section";
import { FeaturedProductSection } from "@/components/home/featured-product-section";
import { ShopByCategorySection } from "@/components/home/shop-by-category-section";
import { TrustBadgesSection } from "@/components/home/trust-badges-section";
import { StatsSection } from "@/components/home/stats-section";
import { WhyGanSection } from "@/components/home/why-gan-section";
import { WholesaleSection } from "@/components/home/wholesale-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { InstagramFeedSection } from "@/components/home/instagram-feed-section";
import { NewsletterSection } from "@/components/home/newsletter-section";

// Data imports
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import {
  fetchHotDeals,
  fetchNewArrivals,
  fetchBestSellers,
  fetchProducts,
} from "@/data/products";
import { testimonials } from "@/data/testimonials";
import {
  heroSlides,
  trustBadges,
  stats,
  ganFeatures,
  skillLevels,
  instagramPosts,
  featuredProduct,
} from "@/data/site-data";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  // Fetch data from Shopify (or fallback to static data)
  const [hotDeals, newArrivals, bestSellers, products] = await Promise.all([
    fetchHotDeals(),
    fetchNewArrivals(),
    fetchBestSellers(),
    fetchProducts(),
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Carousel */}
        <HeroCarousel slides={heroSlides} />

        {/* Brand Logos Marquee */}
        <BrandMarquee brands={brands} />

        {/* Trust Badges */}
        <TrustBadgesSection badges={trustBadges} />

        {/* Shop by Skill Level */}
        <ShopBySkillSection levels={skillLevels} />

        {/* Featured Product Spotlight */}
        <FeaturedProductSection product={featuredProduct} />

        {/* Hot Deals */}
        {hotDeals.length > 0 && (
          <HotDealsSection
            products={hotDeals}
            endDate={new Date(Date.now() + 24 * 60 * 60 * 1000)}
          />
        )}

        {/* Best Sellers */}
        <BestSellersSection products={bestSellers} />

        {/* Why GAN Section */}
        <WhyGanSection features={ganFeatures} />

        {/* New Arrivals */}
        <NewArrivalsSection
          products={newArrivals.length > 0 ? newArrivals : products.slice(0, 10)}
        />

        {/* Shop by Category */}
        <ShopByCategorySection categories={categories} />

        {/* Stats Section */}
        <StatsSection stats={stats} />

        {/* Wholesale Section */}
        <WholesaleSection />

        {/* Testimonials */}
        <TestimonialsSection testimonials={testimonials} />

        {/* Instagram Feed */}
        <InstagramFeedSection images={instagramPosts} handle="@SpeedCubeHub" />

        {/* Newsletter */}
        <NewsletterSection discountPercent={10} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
