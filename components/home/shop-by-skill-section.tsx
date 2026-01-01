"use client";

import Image from "next/image";
import Link from "next/link";
import { Tick01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { SkillLevel } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

interface ShopBySkillSectionProps {
  levels: SkillLevel[];
  className?: string;
}

export function ShopBySkillSection({
  levels,
  className,
}: ShopBySkillSectionProps) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="FIND YOUR PERFECT CUBE"
          title="SHOP BY SKILL LEVEL"
          alignment="center"
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {levels.map((level, index) => (
            <div
              key={level.id}
              className={cn(
                "group relative bg-white dark:bg-[var(--neutral-900)]",
                "rounded-xl overflow-hidden",
                "border border-[var(--neutral-200)] dark:border-white/10",
                "transition-all duration-300",
                "hover:border-[var(--neutral-300)] dark:hover:border-white/20",
                "card-hover",
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Color Top Border - 4px accent */}
              <div
                className="h-1"
                style={{ backgroundColor: level.color }}
              />

              <div className="p-6 lg:p-8">
                {/* Header */}
                <div className="mb-6">
                  <h3
                    className="text-display text-xl font-bold tracking-tight mb-1"
                    style={{ color: level.color }}
                  >
                    {level.title}
                  </h3>
                  <p className="text-sm text-[var(--neutral-500)] dark:text-[var(--neutral-400)]">
                    {level.subtitle}
                  </p>
                </div>

                {/* Image - with spotlight effect */}
                <div className="relative aspect-square mb-6 rounded-lg overflow-hidden bg-[var(--neutral-900)]">
                  {/* Spotlight from top */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[120%] h-[50%] bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-white/20 via-white/5 to-transparent pointer-events-none" />

                  <Image
                    src={level.image}
                    alt={level.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                {/* Recommended Product */}
                <div className="mb-5">
                  <p className="text-eyebrow text-[var(--neutral-400)] mb-1">
                    RECOMMENDED
                  </p>
                  <p className="font-semibold text-[var(--neutral-900)] dark:text-white">
                    {level.level === "beginner" && "GAN 356 RS"}
                    {level.level === "intermediate" && "GAN 356 M Standard"}
                    {level.level === "competition" && "GAN 12 MagLev"}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {level.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center gap-2.5 text-sm text-[var(--neutral-600)] dark:text-[var(--neutral-400)]"
                    >
                      <div className="flex-shrink-0 w-4 h-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <HugeiconsIcon
                          icon={Tick01Icon}
                          className="w-3 h-3 text-emerald-500"
                        />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price Range & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-[var(--neutral-100)] dark:border-white/10">
                  <div>
                    <p className="text-eyebrow text-[var(--neutral-400)] mb-0.5">
                      PRICE RANGE
                    </p>
                    <p className="font-semibold text-[var(--neutral-900)] dark:text-white">
                      {level.priceRange}
                    </p>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    className={cn(
                      "bg-[var(--neutral-900)] hover:bg-[var(--neutral-800)]",
                      "dark:bg-white dark:text-[var(--neutral-900)] dark:hover:bg-[var(--neutral-100)]",
                      "transition-all duration-200",
                      "group/btn"
                    )}
                  >
                    <Link href={`/skill/${level.level}`} className="flex items-center gap-1.5">
                      Shop Now
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 rtl-flip"
                      />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
