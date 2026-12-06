import type { Category } from '@/lib/constants';

export function CategoryChip({ category }: { category: Category }) {
  return (
    <span className="inline-flex whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
      {category}
    </span>
  );
}
