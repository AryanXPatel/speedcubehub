"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductBadge } from "@/components/products/product-badge";
import {
  ZoomInAreaIcon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface ProductImageGalleryProps {
  product: Product;
  className?: string;
}

export function ProductImageGallery({
  product,
  className,
}: ProductImageGalleryProps) {
  const t = useTranslations("product");
  
  // Create images array (use product.images if available, otherwise use main image)
  const images = product.images?.length
    ? product.images
    : [product.image, product.image, product.image, product.image];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const imageRef = useRef<HTMLDivElement>(null);

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !isZoomed) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomPosition({ x: 50, y: 50 });
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Main Image */}
      <div className="relative">
        {/* Badges */}
        {product.badges.length > 0 && (
          <div className="absolute top-4 start-4 flex flex-col gap-2 z-10">
            {product.badges.map((badge) => (
              <ProductBadge key={badge} badge={badge} />
            ))}
          </div>
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className={cn(
                "absolute start-3 top-1/2 -translate-y-1/2 z-10",
                "w-10 h-10 rounded-full",
                "bg-white/90 backdrop-blur-sm",
                "border border-[var(--neutral-200)]",
                "flex items-center justify-center",
                "text-[var(--neutral-600)] hover:text-[var(--neutral-900)]",
                "shadow-sm hover:shadow-md",
                "transition-all duration-200",
                "hover:scale-105 active:scale-95"
              )}
              aria-label={t("previousImage")}
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} className="w-5 h-5 rtl-flip" />
            </button>
            <button
              onClick={handleNext}
              className={cn(
                "absolute end-3 top-1/2 -translate-y-1/2 z-10",
                "w-10 h-10 rounded-full",
                "bg-white/90 backdrop-blur-sm",
                "border border-[var(--neutral-200)]",
                "flex items-center justify-center",
                "text-[var(--neutral-600)] hover:text-[var(--neutral-900)]",
                "shadow-sm hover:shadow-md",
                "transition-all duration-200",
                "hover:scale-105 active:scale-95"
              )}
              aria-label={t("nextImage")}
            >
              <HugeiconsIcon icon={ArrowRight01Icon} className="w-5 h-5 rtl-flip" />
            </button>
          </>
        )}

        {/* Zoom indicator */}
        <div
          className={cn(
            "absolute bottom-4 end-4 z-10",
            "px-3 py-1.5 rounded-full",
            "bg-white/90 backdrop-blur-sm",
            "border border-[var(--neutral-200)]",
            "flex items-center gap-1.5",
            "text-xs text-[var(--neutral-600)]",
            "shadow-sm",
            "pointer-events-none",
            "transition-opacity duration-200",
            isZoomed ? "opacity-100" : "opacity-60"
          )}
        >
          <HugeiconsIcon icon={ZoomInAreaIcon} className="w-3.5 h-3.5" />
          <span>{t("hoverToZoom")}</span>
        </div>

        {/* Main Image Container */}
        <div
          ref={imageRef}
          className={cn(
            "relative aspect-square overflow-hidden",
            "bg-[var(--neutral-50)]",
            "rounded-xl border border-[var(--neutral-200)]",
            "cursor-zoom-in"
          )}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Image
            src={images[selectedIndex]}
            alt={product.name}
            fill
            priority
            className={cn(
              "object-cover transition-transform duration-300",
              isZoomed && "scale-150"
            )}
            style={
              isZoomed
                ? {
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  }
                : undefined
            }
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "relative aspect-square overflow-hidden",
                "rounded-lg",
                "bg-[var(--neutral-50)]",
                "border-2 transition-all duration-200",
                selectedIndex === index
                  ? "border-[var(--brand-600)] shadow-sm"
                  : "border-[var(--neutral-200)] hover:border-[var(--neutral-300)]"
              )}
              aria-label={t("selectImage", { number: index + 1 })}
            >
              <Image
                src={image}
                alt={`${product.name} - ${index + 1}`}
                fill
                className={cn(
                  "object-cover transition-opacity duration-200",
                  selectedIndex === index ? "opacity-100" : "opacity-70 hover:opacity-100"
                )}
                sizes="(max-width: 768px) 25vw, 12vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
