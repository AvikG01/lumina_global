/**
 * CourseCardSkeleton
 * Glassmorphic loading skeleton for catalog & dashboard cards
 */
export function CourseCardSkeleton({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div 
          key={index} 
          className="glass-panel rounded-3xl overflow-hidden border border-white/5 animate-pulse flex flex-col justify-between"
        >
          <div>
            <div className="h-52 w-full bg-slate-800/60 relative">
              <div className="absolute top-3 left-3 w-28 h-5 rounded-full bg-slate-700/60" />
              <div className="absolute bottom-3 right-3 w-16 h-6 rounded-xl bg-slate-700/60" />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-16 h-3 rounded bg-slate-800/80" />
                <div className="w-24 h-3 rounded bg-slate-800/80" />
              </div>
              <div className="w-3/4 h-5 rounded-lg bg-slate-700/80" />
              <div className="w-full h-3 rounded bg-slate-800/80" />
              <div className="w-4/5 h-3 rounded bg-slate-800/80" />
            </div>
          </div>
          <div className="p-6 pt-0 border-t border-white/5">
            <div className="w-full h-11 rounded-xl bg-slate-800/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * TableRowSkeleton
 * Glassmorphic loading skeleton for Admin Data Table rows
 */
export function TableRowSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, index) => (
        <div 
          key={index}
          className="p-4 rounded-2xl glass-panel border border-white/5 animate-pulse flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 rounded-xl bg-slate-800/80 shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="w-1/3 h-4 rounded bg-slate-700/80" />
              <div className="w-1/2 h-3 rounded bg-slate-800/80" />
            </div>
          </div>
          <div className="w-20 h-6 rounded-full bg-slate-800/60 hidden sm:block" />
          <div className="w-16 h-5 rounded bg-slate-800/80" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-800/80" />
            <div className="w-8 h-8 rounded-xl bg-slate-800/80" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * MetricCardSkeleton
 * Glassmorphic loading skeleton for top KPI cards
 */
export function MetricCardSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="glass-panel rounded-2xl p-4 sm:p-5 border border-white/5 animate-pulse">
          <div className="flex items-center justify-between mb-3">
            <div className="w-20 h-3 rounded bg-slate-800/80" />
            <div className="w-5 h-5 rounded-lg bg-slate-800/80" />
          </div>
          <div className="w-16 h-7 rounded-lg bg-slate-700/80 mb-2" />
          <div className="w-24 h-2.5 rounded bg-slate-800/60" />
        </div>
      ))}
    </div>
  );
}
