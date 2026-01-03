import { Skeleton } from "@/components/ui/skeleton";

export default function ShopLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement bar skeleton */}
      <div className="h-10 bg-[var(--neutral-900)]" />

      {/* Header skeleton */}
      <div className="h-16 border-b border-[var(--neutral-200)]" />

      {/* Main content */}
      <main className="flex-1 bg-white py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumb skeleton */}
          <div className="mb-4">
            <Skeleton className="h-4 w-32" />
          </div>

          {/* Title skeleton */}
          <div className="mb-8">
            <Skeleton className="h-10 w-64 mb-2" />
            <Skeleton className="h-5 w-96 max-w-full" />
          </div>

          <div className="flex gap-8">
            {/* Filters skeleton (desktop) */}
            <div className="hidden lg:block w-[280px] shrink-0">
              <div className="space-y-6">
                {/* Category filter */}
                <div className="space-y-3">
                  <Skeleton className="h-5 w-24" />
                  <div className="space-y-2">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <Skeleton key={i} className="h-8 w-full" />
                    ))}
                  </div>
                </div>

                {/* Brand filter */}
                <div className="space-y-3">
                  <Skeleton className="h-5 w-20" />
                  <div className="space-y-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Skeleton key={i} className="h-8 w-full" />
                    ))}
                  </div>
                </div>

                {/* Price range */}
                <div className="space-y-3">
                  <Skeleton className="h-5 w-28" />
                  <div className="flex gap-2">
                    <Skeleton className="h-10 flex-1" />
                    <Skeleton className="h-10 flex-1" />
                  </div>
                </div>

                {/* Skill level */}
                <div className="space-y-3">
                  <Skeleton className="h-5 w-24" />
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-8 w-full" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Products area */}
            <div className="flex-1">
              {/* Mobile filter button + Sort */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  {/* Mobile filter button */}
                  <Skeleton className="lg:hidden h-9 w-24" />
                  {/* Results count */}
                  <Skeleton className="h-5 w-40" />
                </div>
                {/* Sort dropdown */}
                <Skeleton className="h-9 w-40" />
              </div>

              {/* Product grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-[var(--neutral-200)] overflow-hidden"
                  >
                    {/* Image */}
                    <Skeleton className="aspect-square w-full" />

                    {/* Content */}
                    <div className="p-4 space-y-3">
                      {/* Tags */}
                      <div className="flex gap-1">
                        <Skeleton className="h-5 w-12 rounded-full" />
                        <Skeleton className="h-5 w-10 rounded-full" />
                      </div>

                      {/* Name */}
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />

                      {/* Rating */}
                      <Skeleton className="h-4 w-24" />

                      {/* Price + Cart */}
                      <div className="flex items-center justify-between pt-2">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-9 w-9 rounded-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load more skeleton */}
              <div className="mt-8 flex justify-center">
                <Skeleton className="h-10 w-40" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer skeleton */}
      <div className="h-64 bg-[var(--neutral-900)]" />
    </div>
  );
}
