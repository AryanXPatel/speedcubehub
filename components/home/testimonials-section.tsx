"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ArrowRight01Icon, QuoteDownIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Testimonial } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { StarRating } from "@/components/shared/star-rating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  className?: string;
}

export function TestimonialsSection({
  testimonials,
  className,
}: TestimonialsSectionProps) {
  const t = useTranslations("testimonials");
  const tCommon = useTranslations("common");

  // Role translation mapping
  const roleTranslations: Record<string, string> = {
    "Professional Cuber": t("roles.professionalCuber"),
    "Speedcube Enthusiast": t("roles.speedcubeEnthusiast"),
    "Collector": t("roles.collector"),
    "Beginner Cuber": t("roles.beginnerCuber"),
    "Competition Cuber": t("roles.competitionCuber"),
    "Tech Enthusiast": t("roles.techEnthusiast"),
  };

  const getTranslatedRole = (role: string) => {
    return roleTranslations[role] || role;
  };

  return (
    <section className={cn("py-16 md:py-20 bg-[var(--neutral-50)]", className)}>
      <div className="container mx-auto px-4">
        {/* Featured Quote */}
        <div
          className={cn(
            "relative bg-white rounded-2xl p-8 md:p-10 mb-12 overflow-hidden",
            "border border-[var(--neutral-200)]",
            "shadow-lg shadow-black/[0.03]"
          )}
        >
          {/* Decorative accent */}
          <div className="absolute top-0 start-0 w-24 h-24 bg-[var(--brand-50)] rounded-br-full" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div className="aspect-square max-w-[260px] mx-auto md:mx-0 bg-[var(--neutral-100)] rounded-xl" />
            <div>
              <div className="mb-4">
                <HugeiconsIcon
                  icon={QuoteDownIcon}
                  className="w-8 h-8 text-[var(--brand-300)]"
                />
              </div>
              <p className="text-eyebrow text-[var(--brand-600)] mb-2">
                {t("inspirational")}
              </p>
              <blockquote className="text-xl md:text-2xl font-semibold text-[var(--neutral-900)] mb-6 leading-snug">
                {t("quote")}
              </blockquote>
              <div>
                <p className="font-semibold text-[var(--neutral-900)]">Kevin Deyk</p>
                <p className="text-sm text-[var(--neutral-500)]">Team Member / Pro Cuber</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          alignment="center"
        />

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={cn(
                "bg-white rounded-xl p-6",
                "border border-[var(--neutral-200)]",
                "transition-all duration-300",
                "hover:border-[var(--neutral-300)]",
                "hover:shadow-lg hover:shadow-black/[0.03]",
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Rating */}
              <StarRating rating={testimonial.rating} size="sm" className="mb-4" />

              {/* Content */}
              <p className="text-[var(--neutral-600)] text-sm mb-6 line-clamp-4 leading-relaxed">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={testimonial.avatar} />
                  <AvatarFallback className="bg-[var(--neutral-100)] text-sm font-medium text-[var(--neutral-600)]">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm text-[var(--neutral-900)]">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-[var(--neutral-500)]">{getTranslatedRole(testimonial.role)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--neutral-600)] hover:text-[var(--brand-600)] transition-colors duration-200 group"
          >
            {t("readAllReviews")}
            <HugeiconsIcon 
              icon={ArrowRight01Icon} 
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip" 
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
