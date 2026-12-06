import clsx from 'clsx';
import { CATEGORIES, type CategoryFilter } from '@/lib/constants';

const TABS: CategoryFilter[] = ['All', ...CATEGORIES];

interface CategoryTabsProps {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}

export function CategoryTabs({ value, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Filter by category">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          aria-pressed={tab === value}
          onClick={() => onChange(tab)}
          className={clsx(
            'rounded-md border px-3 py-1.5 text-sm',
            tab === value
              ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:bg-obsidian-900 dark:text-slate-300 dark:hover:bg-white/5',
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
