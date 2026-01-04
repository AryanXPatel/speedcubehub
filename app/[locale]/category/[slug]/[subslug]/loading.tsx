export default function SubcategoryLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar skeleton */}
      <div className="h-10 bg-[var(--neutral-900)] animate-pulse" />

      {/* Header skeleton */}
      <div className="h-16 md:h-[72px] border-b border-[var(--neutral-200)] bg-white">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="h-9 w-32 bg-[var(--neutral-100)] rounded animate-pulse" />
          <div className="hidden md:flex gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-5 w-20 bg-[var(--neutral-100)] rounded animate-pulse"
              />
            ))}
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-9 w-9 bg-[var(--neutral-100)] rounded-full animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main content skeleton */}
      <main className="flex-1 bg-white py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumb skeleton */}
          <div className="mb-8">
            <div className="h-4 w-64 bg-[var(--neutral-100)] rounded animate-pulse mb-4" />
            <div className="h-10 w-80 bg-[var(--neutral-100)] rounded animate-pulse mb-2" />
            <div className="h-5 w-96 bg-[var(--neutral-100)] rounded animate-pulse" />
          </div>

          <div className="flex gap-8">
            {/* Filters skeleton (desktop) */}
            <div className="hidden lg:block w-[280px] shrink-0">
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-3">
                    <div className="h-5 w-24 bg-[var(--neutral-100)] rounded animate-pulse" />
                    <div className="space-y-2">
                      {[1, 2, 3].map((j) => (
                        <div
                          key={j}
                          className="h-8 bg-[var(--neutral-100)] rounded animate-pulse"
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
              <div className="flex items-center justify-between mb-6">
                <div className="h-5 w-40 bg-[var(--neutral-100)] rounded animate-pulse" />
                <div className="h-8 w-32 bg-[var(--neutral-100)] rounded animate-pulse" />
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
                      <div className="h-3 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                      <div className="h-4 w-full bg-[var(--neutral-100)] rounded animate-pulse" />
                      <div className="h-3 w-20 bg-[var(--neutral-100)] rounded animate-pulse" />
                      <div className="flex justify-between">
                        <div className="h-5 w-16 bg-[var(--neutral-100)] rounded animate-pulse" />
                        <div className="h-8 w-8 bg-[var(--neutral-100)] rounded-full animate-pulse" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
