export function SkeletonCard() {
  return (
    <div className="bg-black/30 rounded-lg border border-blue-500/20 p-4 animate-pulse">
      <div className="h-4 bg-blue-500/20 rounded w-3/4 mb-3" />
      <div className="h-8 bg-blue-500/20 rounded w-1/2 mb-2" />
      <div className="h-3 bg-blue-500/20 rounded w-full" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="bg-black/30 rounded-lg border border-blue-500/20 p-6 animate-pulse">
      <div className="h-6 bg-blue-500/20 rounded w-1/3 mb-4" />
      <div className="h-64 bg-blue-500/10 rounded" />
    </div>
  );
}

export function SkeletonMetric() {
  return (
    <div className="bg-gradient-to-br from-blue-950/40 to-indigo-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4 animate-pulse">
      <div className="h-4 bg-blue-500/20 rounded w-1/2 mb-3" />
      <div className="h-8 bg-blue-500/20 rounded w-1/3 mb-2" />
      <div className="h-3 bg-blue-500/20 rounded w-2/3" />
    </div>
  );
}

