"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Brand } from "@/types";
import { cn } from "@/lib/utils";

interface BrandMarqueeProps {
  brands: Brand[];
  speed?: "slow" | "normal" | "fast";
  pauseOnHover?: boolean;
  className?: string;
}

const speedMap = {
  slow: "40s",
  normal: "30s",
  fast: "20s",
};

export function BrandMarquee({
  brands,
  speed = "normal",
  pauseOnHover = true,
  className,
}: BrandMarqueeProps) {
  // Duplicate brands for seamless loop
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section className={cn(
      "py-6 md:py-8 bg-[var(--neutral-50)] overflow-hidden",
      "border-y border-[var(--neutral-100)]",
      className
    )}>
      <div
        className={cn(
          "flex items-center animate-marquee",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {duplicatedBrands.map((brand, index) => (
          <Link
            key={`${brand.id}-${index}`}
            href={`/brand/${brand.slug}`}
            className={cn(
              "flex-shrink-0 px-6 md:px-10",
              "transition-all duration-300",
              "grayscale hover:grayscale-0",
              "opacity-50 hover:opacity-100"
            )}
          >
            <div className="relative w-20 h-8 md:w-28 md:h-10">
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-lg md:text-xl font-bold text-[var(--neutral-700)] tracking-tight">
                  {brand.name}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
