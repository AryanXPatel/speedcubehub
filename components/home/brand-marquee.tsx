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
    <section className={cn("py-6 md:py-8 bg-neutral-50 dark:bg-neutral-900/50 overflow-hidden", className)}>
      <div
        className={cn(
          "flex items-center",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{
          animation: `marquee ${speedMap[speed]} linear infinite`,
        }}
      >
        {duplicatedBrands.map((brand, index) => (
          <Link
            key={`${brand.id}-${index}`}
            href={`/brand/${brand.slug}`}
            className="flex-shrink-0 px-6 md:px-10 transition-all duration-300 grayscale hover:grayscale-0 opacity-60 hover:opacity-100"
          >
            <div className="relative w-20 h-8 md:w-28 md:h-10">
              {/* If you have actual logos, use Image component */}
              {/* <Image
                src={brand.logo}
                alt={brand.name}
                fill
                className="object-contain"
              /> */}
              {/* Placeholder text logo */}
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-lg md:text-xl font-bold text-neutral-700 dark:text-neutral-300 tracking-tight">
                  {brand.name}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
