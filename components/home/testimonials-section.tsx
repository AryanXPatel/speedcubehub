"use client";

import Link from "next/link";
import Image from "next/image";
import { QuoteDownIcon } from "@hugeicons/core-free-icons";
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
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div className="container mx-auto px-4">
        {/* Featured Quote */}
        <div className="relative bg-neutral-900 dark:bg-neutral-950 text-white rounded-xl p-8 md:p-12 mb-12 overflow-hidden">
          {/* Background Text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <span className="text-[200px] font-black tracking-tighter">
              SPEED
            </span>
          </div>

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div className="aspect-square max-w-[300px] mx-auto md:mx-0 bg-neutral-800 rounded-lg" />
            <div>
              <div className="mb-4">
                <HugeiconsIcon
                  icon={QuoteDownIcon}
                  className="w-8 h-8 text-neutral-500"
                />
              </div>
              <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                INSPIRATIONAL
              </p>
              <blockquote className="text-xl md:text-2xl font-bold mb-6">
                SPEEDCUBING FREES THE MIND. CONCENTRATE ON THE NEXT MOVE. IT&apos;S A NEW SPORT THAT BRINGS PEOPLE TOGETHER.
              </blockquote>
              <div>
                <p className="font-semibold">KEVIN DEYK</p>
                <p className="text-sm text-neutral-400">TEAM MEMBER / PRO CUBER</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <SectionHeader
          eyebrow="VOICE OF THE EXPERTS"
          title="TESTIMONIALS"
          alignment="center"
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.slice(0, 3).map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6"
            >
              {/* Rating */}
              <StarRating rating={testimonial.rating} size="sm" className="mb-4" />

              {/* Content */}
              <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6 line-clamp-4">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={testimonial.avatar} />
                  <AvatarFallback className="bg-neutral-200 dark:bg-neutral-700 text-sm font-medium">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm text-neutral-900 dark:text-white">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-neutral-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/reviews"
            className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
          >
            READ ALL REVIEWS →
          </Link>
        </div>
      </div>
    </section>
  );
}
