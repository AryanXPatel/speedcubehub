"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ArrowLeft01Icon, ArrowRight01Icon, ShoppingCart01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { HeroSlide, Product } from "@/types";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroCarouselProps {
  slides: HeroSlide[];
  products?: Product[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

// Convert Product to HeroSlide format
function productToSlide(product: Product): HeroSlide {
  // Generate badge from product badges or brand
  const badge = product.badges?.[0] || (product.isFlagship ? "FLAGSHIP" : undefined);

  return {
    id: product.id,
    badge: badge,
    stockBadge: product.inStock ? "In Stock" : undefined,
    title: product.name.split(" ").slice(0, 2).join(" ").toUpperCase(),
    subtitle: product.name.split(" ").slice(2).join(" ") || product.brand?.toUpperCase() || "",
    description: product.description || `Experience the exceptional quality of ${product.name}. Perfect for speedcubing enthusiasts.`,
    image: product.image,
    specs: product.specs,
    price: product.price,
    currency: product.currency || "AED",
    ctaPrimary: { label: "Shop Now", href: `/products/${product.slug}` },
    ctaSecondary: { label: "Learn More", href: `/products/${product.slug}` },
  };
}

export function HeroCarousel({
  slides,
  products,
  autoPlay = true,
  interval = 6000,
  className,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const t = useTranslations("hero");
  const tCommon = useTranslations("common");

  // Use products if available, otherwise fall back to static slides
  const displaySlides = useMemo(() => {
    if (products && products.length > 0) {
      return products.map(productToSlide);
    }
    return slides;
  }, [products, slides]);

  const nextSlide = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % displaySlides.length);
      setProgress(0);
      setIsTransitioning(false);
    }, 150);
  }, [displaySlides.length]);

  const prevSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + displaySlides.length) % displaySlides.length);
      setProgress(0);
      setIsTransitioning(false);
    }, 150);
  };

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setProgress(0);
      setIsTransitioning(false);
    }, 150);
  };

  useEffect(() => {
    if (!autoPlay) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + 100 / (interval / 100);
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [autoPlay, interval, nextSlide]);

  const currentSlide = displaySlides[currentIndex];

  return (
    <section className={cn("relative overflow-hidden bg-white", className)}>
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--neutral-50)] via-white to-[var(--brand-50)]/30" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--brand-50)]/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--brand-100)]/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[480px] md:min-h-[540px] py-12 md:py-16">
          {/* Content */}
          <div
            className={cn(
              "order-2 lg:order-1 text-center lg:text-start",
              "transition-all duration-200",
              isTransitioning ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"
            )}
          >
            {/* Badges */}
            <div className="flex items-center gap-2 justify-center lg:justify-start mb-4">
              {currentSlide.badge && (
                <Badge className="bg-[var(--brand-600)] hover:bg-[var(--brand-500)] text-white px-3 py-1 text-[10px] font-semibold tracking-wide">
                  {currentSlide.badge}
                </Badge>
              )}
              {currentSlide.stockBadge && (
                <Badge
                  variant="outline"
                  className="border-emerald-300 bg-emerald-50 text-emerald-700 px-3 py-1 text-[10px] font-semibold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 me-1.5 animate-subtle-pulse" />
                  {currentSlide.stockBadge}
                </Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="text-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--neutral-900)] mb-1.5 leading-[1.08]">
              {currentSlide.title}
            </h1>
            <h2 className="text-display text-2xl md:text-3xl lg:text-4xl font-semibold text-[var(--brand-600)] mb-4">
              {currentSlide.subtitle}
            </h2>

            {/* Description */}
            <p className="text-[var(--neutral-600)] text-base md:text-lg mb-6 max-w-md mx-auto lg:mx-0 leading-relaxed">
              {currentSlide.description}
            </p>

            {/* Specs */}
            {currentSlide.specs && (
              <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center lg:justify-start mb-6">
                {currentSlide.specs.map((spec, index) => (
                  <div key={index} className="flex flex-col">
                    <span className="text-eyebrow text-[var(--neutral-400)] mb-0.5">
                      {spec.label}
                    </span>
                    <span className="font-semibold text-[var(--neutral-900)] text-base">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Price & CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <div className="text-start">
                <p className="text-eyebrow text-[var(--neutral-400)] mb-0.5">
                  {tCommon("startingAt")}
                </p>
                <p className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)]">
                  {formatPrice(currentSlide.price, currentSlide.currency)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className={cn(
                    "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
                    "text-white font-medium px-6",
                    "transition-all duration-200",
                    "hover:shadow-lg hover:shadow-[var(--brand-500)]/20",
                    "hover:-translate-y-0.5"
                  )}
                >
                  <Link href={currentSlide.ctaPrimary.href} className="flex items-center gap-2">
                    <HugeiconsIcon icon={ShoppingCart01Icon} className="w-4 h-4" />
                    {currentSlide.ctaPrimary.label}
                  </Link>
                </Button>
                {currentSlide.ctaSecondary && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-[var(--neutral-200)] text-[var(--neutral-700)] hover:bg-[var(--neutral-50)] hover:border-[var(--neutral-300)] transition-all duration-200"
                  >
                    <Link href={currentSlide.ctaSecondary.href}>
                      {currentSlide.ctaSecondary.label}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            className={cn(
              "order-1 lg:order-2 relative",
              "transition-all duration-200",
              isTransitioning ? "opacity-0 scale-97" : "opacity-100 scale-100"
            )}
          >
            <div className="relative aspect-square max-w-[90%] sm:max-w-[340px] md:max-w-[420px] mx-auto">
              {/* Soft glow behind product */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-200)]/40 via-[var(--brand-100)]/30 to-transparent rounded-full blur-3xl scale-90" />
              
              {/* Subtle ring decoration */}
              <div className="absolute inset-4 border border-[var(--neutral-200)]/50 rounded-full" />
              <div className="absolute inset-8 border border-[var(--neutral-200)]/30 rounded-full" />

              {/* Image Container */}
              <div className="relative w-full h-full animate-float">
                <Image
                  src={currentSlide.image}
                  alt={`${currentSlide.title} ${currentSlide.subtitle}`}
                  fill
                  className="object-contain drop-shadow-xl"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="absolute bottom-6 start-1/2 -translate-x-1/2 flex items-center gap-4">
          {/* Arrow Controls */}
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-white hover:bg-[var(--neutral-50)] transition-all duration-200 border border-[var(--neutral-200)] shadow-sm hover:shadow-md"
            aria-label={t("previousSlide")}
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="w-4 h-4 text-[var(--neutral-600)] rtl-flip" />
          </button>

          {/* Slide indicators */}
          <div className="flex items-center gap-2">
            {displaySlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  index === currentIndex 
                    ? "w-8 bg-[var(--brand-600)]" 
                    : "w-1.5 bg-[var(--neutral-300)] hover:bg-[var(--neutral-400)]"
                )}
                aria-label={t("goToSlide", { number: index + 1 })}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-white hover:bg-[var(--neutral-50)] transition-all duration-200 border border-[var(--neutral-200)] shadow-sm hover:shadow-md"
            aria-label={t("nextSlide")}
          >
            <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4 text-[var(--neutral-600)] rtl-flip" />
          </button>
        </div>
      </div>
    </section>
  );
}
