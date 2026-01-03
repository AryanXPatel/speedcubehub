"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { StarRating } from "@/components/shared/star-rating";
import {
  CheckmarkCircle01Icon,
  TruckDeliveryIcon,
  ArrowRight01Icon,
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
    { id: "shipping", label: t("shipping") },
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

function ReviewsTab({ product }: { product: Product }) {
  const t = useTranslations("product.tabs");

  // Mock reviews data
  const mockReviews = [
    {
      id: 1,
      author: "Ahmed K.",
      rating: 5,
      date: "2024-01-15",
      title: "Best cube I've ever used!",
      content:
        "Amazing quality and incredibly smooth. My times improved within a week of using this cube. Highly recommended!",
      verified: true,
    },
    {
      id: 2,
      author: "Sarah M.",
      rating: 5,
      date: "2024-01-10",
      title: "Perfect for competitions",
      content:
        "Used this at my last competition and achieved a new PB. The corner cutting is phenomenal.",
      verified: true,
    },
    {
      id: 3,
      author: "Mohammed A.",
      rating: 4,
      date: "2024-01-05",
      title: "Great cube, fast delivery",
      content:
        "Very happy with the purchase. Cube arrived the same day I ordered. Quality is top-notch.",
      verified: true,
    },
  ];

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
            {t("basedOn", { count: product.reviewsCount })}
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => {
            const percentage =
              stars === 5 ? 75 : stars === 4 ? 18 : stars === 3 ? 5 : 2;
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

      {/* Reviews List */}
      <div className="space-y-6">
        {mockReviews.map((review) => (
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
            <h4 className="font-medium text-[var(--neutral-900)] mb-2">
              {review.title}
            </h4>
            <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
              {review.content}
            </p>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-8 text-center">
        <button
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
    </div>
  );
}
