export default function DashboardLoading() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div>
        <div className="h-10 bg-charcoal-light/50 rounded-xl w-1/3 mb-2"></div>
        <div className="h-4 bg-charcoal-light/30 rounded-full w-1/4"></div>
      </div>

      {/* Stats Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass rounded-xl p-5 h-[116px]">
            <div className="flex justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-charcoal-light/50"></div>
              <div className="w-12 h-4 rounded-full bg-charcoal-light/30"></div>
            </div>
            <div className="h-8 bg-charcoal-light/50 rounded-xl w-1/2 mt-2"></div>
          </div>
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="glass rounded-xl p-6 h-[328px]">
            <div className="h-6 bg-charcoal-light/50 rounded-xl w-1/4 mb-4"></div>
            <div className="h-60 bg-charcoal-light/30 rounded-xl w-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
