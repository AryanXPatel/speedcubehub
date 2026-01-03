export default function CategoryLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar Skeleton */}
      <div className="h-10 bg-[var(--neutral-900)]" />

      {/* Header Skeleton */}
      <div className="h-16 bg-white border-b border-[var(--neutral-200)]" />

      {/* Main Content Skeleton */}
      <main className="flex-1 bg-white">
        <div className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            {/* Breadcrumb skeleton */}
            <div className="flex items-center gap-2 mb-4">
              <div className="h-4 w-12 bg-[var(--neutral-100)] rounded animate-pulse" />
              <div className="h-4 w-2 bg-[var(--neutral-100)] rounded animate-pulse" />
              <div className="h-4 w-12 bg-[var(--neutral-100)] rounded animate-pulse" />
              <div className="h-4 w-2 bg-[var(--neutral-100)] rounded animate-pulse" />
              <div className="h-4 w-20 bg-[var(--neutral-100)] rounded animate-pulse" />
            </div>

            {/* Header skeleton */}
            <div className="mb-8 md:mb-10">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <div className="h-12 w-72 bg-[var(--neutral-100)] rounded animate-pulse mb-2 md:mb-3" />
                  <div className="h-5 w-96 max-w-full bg-[var(--neutral-100)] rounded animate-pulse" />
                </div>
                <div className="h-8 w-28 bg-[var(--neutral-100)] rounded-full animate-pulse" />
              </div>
            </div>

            <div className="flex gap-8">
              {/* Filters skeleton (desktop) */}
              <div className="hidden lg:block w-[280px] shrink-0">
                <div className="space-y-6">
                  {/* Filter header */}
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 bg-[var(--neutral-100)] rounded animate-pulse" />
                    <div className="h-5 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                  </div>

                  {/* Filter sections */}
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="space-y-3">
                      <div className="h-4 w-24 bg-[var(--neutral-100)] rounded animate-pulse" />
                      <div className="space-y-2">
                        {[1, 2, 3].map((j) => (
                          <div
                            key={j}
                            className="h-9 bg-[var(--neutral-100)] rounded-lg animate-pulse"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Products skeleton */}
              <div className="flex-1">
                {/* Controls skeleton */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    {/* Mobile filter button skeleton */}
                    <div className="lg:hidden h-9 w-24 bg-[var(--neutral-100)] rounded animate-pulse" />
                    {/* Results count skeleton */}
                    <div className="h-5 w-40 bg-[var(--neutral-100)] rounded animate-pulse" />
                  </div>
                  {/* Sort dropdown skeleton */}
                  <div className="h-9 w-36 bg-[var(--neutral-100)] rounded animate-pulse" />
                </div>

                {/* Grid skeleton */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl border border-[var(--neutral-200)] overflow-hidden"
                    >
                      <div className="aspect-square bg-[var(--neutral-100)] animate-pulse" />
                      <div className="p-4 space-y-3">
                        {/* Tags skeleton */}
                        <div className="flex gap-1">
                          <div className="h-5 w-14 bg-[var(--neutral-100)] rounded-full animate-pulse" />
                          <div className="h-5 w-16 bg-[var(--neutral-100)] rounded-full animate-pulse" />
                        </div>
                        {/* Title skeleton */}
                        <div className="h-4 w-full bg-[var(--neutral-100)] rounded animate-pulse" />
                        <div className="h-4 w-3/4 bg-[var(--neutral-100)] rounded animate-pulse" />
                        {/* Rating skeleton */}
                        <div className="h-3 w-20 bg-[var(--neutral-100)] rounded animate-pulse" />
                        {/* Price & cart skeleton */}
                        <div className="flex justify-between items-center">
                          <div className="h-5 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                          <div className="h-9 w-9 bg-[var(--neutral-100)] rounded-full animate-pulse" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Load more skeleton */}
                <div className="mt-8 flex flex-col items-center gap-4">
                  <div className="h-1 w-32 bg-[var(--neutral-100)] rounded animate-pulse" />
                  <div className="h-10 w-40 bg-[var(--neutral-100)] rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Skeleton */}
      <div className="h-96 bg-[var(--neutral-900)]" />
    </div>
  );
}
