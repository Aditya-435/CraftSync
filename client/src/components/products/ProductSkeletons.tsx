const range = (count: number) => Array.from({ length: count }, (_, i) => i);

export function TableSkeleton({ rows }: { rows: number }) {
  return (
    <div className="glass overflow-hidden" aria-busy="true" aria-label="Loading products">
      <div className="flex gap-6 border-b border-slate-200 px-5 py-4 dark:border-white/[0.07]">
        {[24, 12, 14, 10, 14].map((width, i) => (
          <div key={i} className="skeleton h-3" style={{ width: `${width}%` }} />
        ))}
      </div>
      <div className="divide-y divide-slate-200/70 dark:divide-white/[0.05]">
        {range(rows).map((row) => (
          <div key={row} className="flex items-center gap-6 px-5 py-3.5">
            <div className="flex w-[30%] items-center gap-3">
              <div className="skeleton h-10 w-10 shrink-0 rounded-xl" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3.5 w-3/4" />
                <div className="skeleton h-2.5 w-1/2" />
              </div>
            </div>
            <div className="skeleton h-3 w-[12%]" />
            <div className="skeleton h-5 w-[10%] rounded-md" />
            <div className="skeleton h-3.5 w-[8%]" />
            <div className="skeleton h-5 w-[14%] rounded-full" />
            <div className="ml-auto flex gap-2">
              <div className="skeleton h-8 w-8 rounded-lg" />
              <div className="skeleton h-8 w-8 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GridSkeleton({ count }: { count: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-busy="true"
      aria-label="Loading products"
    >
      {range(count).map((card) => (
        <div key={card} className="glass overflow-hidden">
          <div className="skeleton h-28 rounded-none" />
          <div className="space-y-3 p-4">
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-2/3" />
            <div className="flex items-end justify-between pt-3">
              <div className="space-y-2">
                <div className="skeleton h-5 w-20" />
                <div className="skeleton h-3 w-28" />
              </div>
              <div className="skeleton h-8 w-16 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
