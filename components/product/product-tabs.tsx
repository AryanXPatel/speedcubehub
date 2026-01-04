"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { StarRating } from "@/components/shared/star-rating";
import {
  getProductReviews,
  transformReview,
  getWriteReviewUrl,
  type JudgeMeReview,
} from "@/lib/judgeme";
import {
  CheckmarkCircle01Icon,
  TruckDeliveryIcon,
  ArrowRight01Icon,
  Loading03Icon,
  Edit02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface ProductTabsProps {
  product: Product;
  className?: string;
}

type TabId = "description" | "specifications" | "shipping" | "reviews";

export function ProductTabs({ product, className }: ProductTabsProps) {
  const t = useTranslations("product.tabs");
  const [activeTab, setActiveTab] = useState<TabId>("description");

  const tabs: { id: TabId; label: string }[] = [
    { id: "description", label: t("description") },
    { id: "specifications", label: t("specifications") },
    { id: "shipping", label: t("shipping.label") },
    { id: "reviews", label: t("reviews", { count: product.reviewsCount }) },
  ];

  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div className="container mx-auto px-4">
        {/* Tab Navigation */}
        <div className="border-b border-[var(--neutral-200)]">
          <nav className="flex gap-8 overflow-x-auto hide-scrollbar -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "pb-4 text-sm font-medium whitespace-nowrap",
                  "border-b-2 transition-colors duration-200",
                  activeTab === tab.id
                    ? "border-[var(--brand-600)] text-[var(--brand-600)]"
                    : "border-transparent text-[var(--neutral-500)] hover:text-[var(--neutral-700)] hover:border-[var(--neutral-300)]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="pt-8">
          {activeTab === "description" && (
            <DescriptionTab product={product} />
          )}
          {activeTab === "specifications" && (
            <SpecificationsTab product={product} />
          )}
          {activeTab === "shipping" && <ShippingTab />}
          {activeTab === "reviews" && <ReviewsTab product={product} />}
        </div>
      </div>
    </section>
  );
}

function DescriptionTab({ product }: { product: Product }) {
  const t = useTranslations("product.tabs");

  return (
    <div className="max-w-3xl animate-fade-in">
      <h3 className="text-xl font-bold text-[var(--neutral-900)] mb-4">
        {t("aboutProduct")}
      </h3>
      <div className="prose prose-sm max-w-none text-[var(--neutral-600)]">
        <p className="leading-relaxed">
          {product.description ||
            `The ${product.name} is a premium speedcube designed for cubers who demand the best performance. 
            Featuring advanced engineering and precision manufacturing, this cube delivers exceptional corner cutting, 
            smooth turning, and outstanding stability.`}
        </p>
        <p className="leading-relaxed mt-4">
          {`Whether you're a beginner looking to improve your times or a competitive speedcuber aiming for world records, 
            the ${product.name} provides the performance and reliability you need.`}
        </p>
      </div>

      {/* Features List */}
      <div className="mt-8">
        <h4 className="text-sm font-semibold text-[var(--neutral-900)] mb-4 uppercase tracking-wide">
          {t("keyFeatures")}
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {product.tags.map((tag, index) => (
            <li key={index} className="flex items-center gap-3">
              <HugeiconsIcon
                icon={CheckmarkCircle01Icon}
                className="w-5 h-5 text-emerald-600 shrink-0"
              />
              <span className="text-sm text-[var(--neutral-700)]">
                {tag.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SpecificationsTab({ product }: { product: Product }) {
  const t = useTranslations("product.tabs");

  // Default specs if product doesn't have any
  const specs = product.specs?.length
    ? product.specs
    : [
        { icon: "Weight", label: "Weight", value: "~85g" },
        { icon: "Size", label: "Size", value: "56mm" },
        { icon: "Type", label: "Magnets", value: "Magnetic" },
      ];

  const additionalSpecs = [
    { label: t("specs.brand"), value: product.brand.toUpperCase() },
    { label: t("specs.category"), value: product.category.replace(/-/g, " ") },
    {
      label: t("specs.skillLevel"),
      value: product.skillLevel
        ? product.skillLevel.charAt(0).toUpperCase() + product.skillLevel.slice(1)
        : "All Levels",
    },
    { label: t("specs.inBox"), value: t("specs.inBoxValue") },
  ];

  return (
    <div className="max-w-3xl animate-fade-in">
      <h3 className="text-xl font-bold text-[var(--neutral-900)] mb-6">
        {t("technicalSpecs")}
      </h3>

      {/* Main Specs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {specs.map((spec, index) => (
          <div
            key={index}
            className={cn(
              "p-4 rounded-xl",
              "bg-[var(--neutral-50)] border border-[var(--neutral-100)]"
            )}
          >
            <div className="text-xs font-medium text-[var(--neutral-500)] uppercase tracking-wide mb-1">
              {spec.label}
            </div>
            <div className="text-base font-semibold text-[var(--neutral-900)]">
              {spec.value}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Specs Table */}
      <div className="border border-[var(--neutral-200)] rounded-xl overflow-hidden">
        <table className="w-full">
          <tbody>
            {additionalSpecs.map((spec, index) => (
              <tr
                key={index}
                className={cn(
                  index !== additionalSpecs.length - 1 &&
                    "border-b border-[var(--neutral-100)]"
                )}
              >
                <td className="px-4 py-3 text-sm text-[var(--neutral-500)] bg-[var(--neutral-50)] w-1/3">
                  {spec.label}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-[var(--neutral-900)]">
                  {spec.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ShippingTab() {
  const t = useTranslations("product.tabs");

  const shippingInfo = [
    {
      title: t("shipping.sameDayTitle"),
      description: t("shipping.sameDayDesc"),
      icon: TruckDeliveryIcon,
    },
    {
      title: t("shipping.freeTitle"),
      description: t("shipping.freeDesc"),
      icon: CheckmarkCircle01Icon,
    },
    {
      title: t("shipping.internationalTitle"),
      description: t("shipping.internationalDesc"),
      icon: ArrowRight01Icon,
    },
  ];

  return (
    <div className="max-w-3xl animate-fade-in">
      <h3 className="text-xl font-bold text-[var(--neutral-900)] mb-6">
        {t("shippingAndReturns")}
      </h3>

      <div className="space-y-4 mb-8">
        {shippingInfo.map((item, index) => (
          <div
            key={index}
            className={cn(
              "flex items-start gap-4 p-4 rounded-xl",
              "bg-[var(--neutral-50)] border border-[var(--neutral-100)]"
            )}
          >
            <div className="p-2 rounded-lg bg-white border border-[var(--neutral-200)]">
              <HugeiconsIcon
                icon={item.icon}
                className="w-5 h-5 text-[var(--brand-600)]"
              />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[var(--neutral-900)] mb-1">
                {item.title}
              </h4>
              <p className="text-sm text-[var(--neutral-600)]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Returns Policy */}
      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
        <h4 className="text-sm font-semibold text-emerald-900 mb-2">
          {t("returns.title")}
        </h4>
        <p className="text-sm text-emerald-700">{t("returns.description")}</p>
      </div>
    </div>
  );
}

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  verified: boolean;
}

function ReviewsTab({ product }: { product: Product }) {
  const t = useTranslations("product.tabs");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  // Fetch reviews from Judge.me
  useEffect(() => {
    async function fetchReviews() {
      setIsLoading(true);
      try {
        const response = await getProductReviews(product.slug, 1, 10);
        const transformedReviews = response.reviews.map(transformReview);
        setReviews(transformedReviews);
        setTotalCount(response.total_count);
        setHasMore(response.reviews.length < response.total_count);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
        setReviews([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchReviews();
  }, [product.slug]);

  const loadMoreReviews = async () => {
    const nextPage = currentPage + 1;
    try {
      const response = await getProductReviews(product.slug, nextPage, 10);
      const transformedReviews = response.reviews.map(transformReview);
      setReviews((prev) => [...prev, ...transformedReviews]);
      setCurrentPage(nextPage);
      setHasMore(reviews.length + response.reviews.length < response.total_count);
    } catch (error) {
      console.error("Failed to load more reviews:", error);
    }
  };

  const writeReviewUrl = getWriteReviewUrl(product.slug);

  // Calculate rating distribution from actual reviews
  const ratingDistribution = reviews.reduce(
    (acc, review) => {
      acc[review.rating] = (acc[review.rating] || 0) + 1;
      return acc;
    },
    {} as Record<number, number>
  );

  return (
    <div className="max-w-3xl animate-fade-in">
      {/* Review Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8 pb-8 border-b border-[var(--neutral-200)]">
        <div className="text-center sm:text-start">
          <div className="text-5xl font-bold text-[var(--neutral-900)]">
            {product.rating.toFixed(1)}
          </div>
          <StarRating rating={product.rating} size="md" className="mt-2" />
          <div className="text-sm text-[var(--neutral-500)] mt-1">
            {t("basedOn", { count: totalCount || product.reviewsCount })}
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = ratingDistribution[stars] || 0;
            const total = reviews.length || 1;
            const percentage = reviews.length > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm text-[var(--neutral-600)] w-6">
                  {stars}
                </span>
                <div className="flex-1 h-2 bg-[var(--neutral-100)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--brand-500)] rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-[var(--neutral-500)] w-10">
                  {percentage}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Write Review CTA */}
      <div className="mb-8">
        <a
          href={writeReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl",
            "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
            "text-white text-sm font-medium",
            "transition-all duration-200"
          )}
        >
          <HugeiconsIcon icon={Edit02Icon} className="w-4 h-4" />
          {t("writeReview")}
        </a>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="py-12 text-center">
          <HugeiconsIcon
            icon={Loading03Icon}
            className="w-8 h-8 mx-auto text-[var(--neutral-400)] animate-spin"
          />
          <p className="mt-2 text-sm text-[var(--neutral-500)]">
            Loading reviews...
          </p>
        </div>
      )}

      {/* No Reviews State */}
      {!isLoading && reviews.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-[var(--neutral-500)] mb-4">
            {t("noReviews")}
          </p>
          <a
            href={writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl",
              "border border-[var(--brand-200)] bg-[var(--brand-50)]",
              "text-[var(--brand-600)] text-sm font-medium",
              "hover:bg-[var(--brand-100)]",
              "transition-all duration-200"
            )}
          >
            <HugeiconsIcon icon={Edit02Icon} className="w-4 h-4" />
            {t("beFirstToReview")}
          </a>
        </div>
      )}

      {/* Reviews List */}
      {!isLoading && reviews.length > 0 && (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className={cn(
                "p-5 rounded-xl",
                "bg-white border border-[var(--neutral-200)]",
                "shadow-[var(--shadow-card)]"
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-[var(--neutral-900)]">
                      {review.author}
                    </span>
                    {review.verified && (
                      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        {t("verified")}
                      </span>
                    )}
                  </div>
                  <StarRating rating={review.rating} size="sm" />
                </div>
                <span className="text-xs text-[var(--neutral-400)]">
                  {new Date(review.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              {review.title && (
                <h4 className="font-medium text-[var(--neutral-900)] mb-2">
                  {review.title}
                </h4>
              )}
              <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
                {review.content}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Load More Button */}
      {!isLoading && hasMore && (
        <div className="mt-8 text-center">
          <button
            onClick={loadMoreReviews}
            className={cn(
              "px-6 py-3 rounded-xl",
              "text-sm font-medium",
              "border border-[var(--neutral-200)]",
              "text-[var(--neutral-700)] hover:text-[var(--neutral-900)]",
              "hover:border-[var(--neutral-300)] hover:bg-[var(--neutral-50)]",
              "transition-all duration-200"
            )}
          >
            {t("loadMoreReviews")}
          </button>
        </div>
      )}
    </div>
  );
}
