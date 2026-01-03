"use client";

import { cn } from "@/lib/utils";

export function ProductPageSkeleton() {
  return (
    <div className="animate-fade-in">
      {/* Breadcrumb skeleton */}
      <div className="border-b border-[var(--neutral-100)]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="h-4 w-12 bg-[var(--neutral-100)] rounded animate-pulse" />
            <div className="h-4 w-4 bg-[var(--neutral-100)] rounded animate-pulse" />
            <div className="h-4 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
            <div className="h-4 w-4 bg-[var(--neutral-100)] rounded animate-pulse" />
            <div className="h-4 w-32 bg-[var(--neutral-100)] rounded animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main product section skeleton */}
      <div className="py-8 md:py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Image gallery skeleton */}
            <div className="space-y-4">
              <div className="aspect-square bg-[var(--neutral-100)] rounded-xl animate-pulse" />
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-[var(--neutral-100)] rounded-lg animate-pulse"
                  />
                ))}
              </div>
            </div>

            {/* Product info skeleton */}
            <div className="space-y-6">
              {/* Badges */}
              <div className="flex gap-2">
                <div className="h-6 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-6 w-12 bg-[var(--neutral-100)] rounded animate-pulse" />
              </div>

              {/* Title */}
              <div className="space-y-2">
                <div className="h-10 w-full bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-10 w-2/3 bg-[var(--neutral-100)] rounded animate-pulse" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="h-5 w-24 bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-5 w-20 bg-[var(--neutral-100)] rounded animate-pulse" />
              </div>

              {/* Price */}
              <div className="flex items-center gap-3">
                <div className="h-9 w-24 bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-6 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-6 w-12 bg-[var(--neutral-100)] rounded animate-pulse" />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <div className="h-4 w-full bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-4 w-4/5 bg-[var(--neutral-100)] rounded animate-pulse" />
              </div>

              {/* Divider */}
              <div className="h-px bg-[var(--neutral-100)]" />

              {/* Specs */}
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="p-4 bg-[var(--neutral-50)] rounded-lg animate-pulse"
                  >
                    <div className="h-8 w-8 bg-[var(--neutral-100)] rounded-lg mb-2" />
                    <div className="h-3 w-12 bg-[var(--neutral-100)] rounded mb-1" />
                    <div className="h-4 w-16 bg-[var(--neutral-100)] rounded" />
                  </div>
                ))}
              </div>

              {/* Quantity and add to cart */}
              <div className="flex items-center gap-4">
                <div className="h-12 w-32 bg-[var(--neutral-100)] rounded-lg animate-pulse" />
                <div className="h-12 flex-1 bg-[var(--neutral-100)] rounded-lg animate-pulse" />
              </div>

              {/* Secondary buttons */}
              <div className="flex gap-3">
                <div className="h-12 flex-1 bg-[var(--neutral-100)] rounded-lg animate-pulse" />
                <div className="h-12 w-12 bg-[var(--neutral-100)] rounded-lg animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust features skeleton */}
      <div className="border-y border-[var(--neutral-100)] py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-10 w-10 bg-[var(--neutral-100)] rounded-lg animate-pulse" />
                <div className="space-y-1">
                  <div className="h-4 w-24 bg-[var(--neutral-100)] rounded animate-pulse" />
                  <div className="h-3 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs skeleton */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex gap-8 border-b border-[var(--neutral-200)] mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-6 w-20 bg-[var(--neutral-100)] rounded animate-pulse"
              />
            ))}
          </div>
          <div className="space-y-4">
            <div className="h-4 w-full bg-[var(--neutral-100)] rounded animate-pulse" />
            <div className="h-4 w-4/5 bg-[var(--neutral-100)] rounded animate-pulse" />
            <div className="h-4 w-3/4 bg-[var(--neutral-100)] rounded animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
