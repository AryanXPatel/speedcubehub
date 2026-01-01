"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft01Icon, ArrowRight01Icon, ShoppingCart01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { HeroSlide } from "@/types";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroCarouselProps {
  slides: HeroSlide[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

export function HeroCarousel({
  slides,
  autoPlay = true,
  interval = 5000,
  className,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
      setProgress(0);
      setIsTransitioning(false);
    }, 200);
  }, [slides.length]);

  const prevSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
      setProgress(0);
      setIsTransitioning(false);
    }, 200);
  };

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setProgress(0);
      setIsTransitioning(false);
    }, 200);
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

  const currentSlide = slides[currentIndex];

  return (
    <section className={cn("relative overflow-hidden", className)}>
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--neutral-950)] via-[var(--neutral-900)] to-[var(--neutral-950)]" />

      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[var(--burgundy-900)]/20 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[520px] md:min-h-[600px] py-10 md:py-16">
          {/* Content */}
          <div
            className={cn(
              "order-2 lg:order-1 text-center lg:text-start",
              "transition-all duration-300",
              isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            )}
          >
            {/* Badges */}
            <div className="flex items-center gap-2.5 justify-center lg:justify-start mb-5">
              {currentSlide.badge && (
                <Badge className="bg-[var(--burgundy-600)] hover:bg-[var(--burgundy-500)] text-white px-3 py-1 text-xs font-medium tracking-wide">
                  {currentSlide.badge}
                </Badge>
              )}
              {currentSlide.stockBadge && (
                <Badge
                  variant="outline"
                  className="border-emerald-500/50 bg-emerald-500/10 text-emerald-400 px-3 py-1"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 me-1.5 animate-pulse" />
                  {currentSlide.stockBadge}
                </Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="text-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white mb-2 leading-[1.1]">
              {currentSlide.title}
            </h1>
            <h2 className="text-display text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--burgundy-400)] mb-4">
              {currentSlide.subtitle}
            </h2>

            {/* Description */}
            <p className="text-[var(--neutral-400)] text-base md:text-lg mb-8 max-w-lg mx-auto lg:mx-0">
              {currentSlide.description}
            </p>

            {/* Specs */}
            {currentSlide.specs && (
              <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center lg:justify-start mb-8">
                {currentSlide.specs.map((spec, index) => (
                  <div key={index} className="flex flex-col">
                    <span className="text-eyebrow text-[var(--neutral-500)] mb-1">
                      {spec.label}
                    </span>
                    <span className="font-semibold text-white text-lg">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Price & CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
              <div className="text-start">
                <p className="text-eyebrow text-[var(--neutral-500)] mb-1">
                  Starting at
                </p>
                <p className="text-2xl md:text-3xl font-bold text-white">
                  {formatPrice(currentSlide.price, currentSlide.currency)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className={cn(
                    "bg-[var(--burgundy-600)] hover:bg-[var(--burgundy-500)]",
                    "text-white font-medium px-6",
                    "transition-all duration-300",
                    "btn-glow"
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
                    className="border-white/20 text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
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
              "transition-all duration-300",
              isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
            )}
          >
            <div className="relative aspect-square max-w-[380px] md:max-w-[480px] mx-auto">
              {/* Spotlight effect from top */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[150%] h-[60%] bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-white/15 via-white/5 to-transparent pointer-events-none animate-spotlight" />

              {/* Ambient glow behind product */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--burgundy-500)]/10 to-amber-500/10 rounded-full blur-3xl scale-75 opacity-60" />

              {/* Image Container */}
              <div className="relative w-full h-full">
                <Image
                  src={currentSlide.image}
                  alt={`${currentSlide.title} ${currentSlide.subtitle}`}
                  fill
                  className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Floating Stats Card - Glass morphism */}
              <div className="absolute top-8 end-0 glass-dark rounded-xl shadow-2xl p-4 hidden md:block border border-white/10">
                <p className="text-eyebrow text-[var(--neutral-500)] mb-0.5">
                  Precision
                </p>
                <p className="text-2xl font-bold text-white">
                  0.001s
                </p>
                <p className="text-xs text-[var(--neutral-400)]">
                  Tracking Accuracy
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="absolute bottom-6 start-1/2 -translate-x-1/2 flex items-center gap-4">
          {/* Arrow Controls */}
          <button
            onClick={prevSlide}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 border border-white/10"
            aria-label="Previous slide"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="w-4 h-4 text-white rtl-flip" />
          </button>

          {/* Slide indicator */}
          <div className="flex items-center gap-1 text-sm text-[var(--neutral-400)]">
            <span className="font-medium text-white">0{currentIndex + 1}</span>
            <span className="mx-2">—</span>
            {/* Progress bar */}
            <div className="w-24 h-0.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--burgundy-500)] rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mx-2">—</span>
            <span>0{slides.length}</span>
          </div>

          <button
            onClick={nextSlide}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 border border-white/10"
            aria-label="Next slide"
          >
            <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4 text-white rtl-flip" />
          </button>
        </div>
      </div>
    </section>
  );
}
