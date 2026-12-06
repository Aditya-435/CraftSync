import clsx from 'clsx';
import { ArrowUpDown, LayoutGrid, Rows3, Search, X } from 'lucide-react';
import { Spinner } from '@/components/feedback/Spinner';
import { SORT_OPTIONS, type SortOptionValue } from '@/lib/constants';
import type { ViewMode } from '@/types';

interface ProductToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  isSearching: boolean;
  sort: SortOptionValue;
  onSortChange: (value: SortOptionValue) => void;
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

const VIEWS = [
  { value: 'table', label: 'Table view', icon: Rows3 },
  { value: 'grid', label: 'Grid view', icon: LayoutGrid },
] as const;

export function ProductToolbar({
  search,
  onSearchChange,
  isSearching,
  sort,
  onSortChange,
  view,
  onViewChange,
}: ProductToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by name or SKU..."
          aria-label="Search products by name or SKU"
          className="input pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {isSearching ? (
            <Spinner className="text-indigo-500" />
          ) : (
            search && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1 sm:w-56 sm:flex-none">
          <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortOptionValue)}
            aria-label="Sort products"
            className="input cursor-pointer appearance-none pl-10"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className="flex shrink-0 rounded-md border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-obsidian-900" role="radiogroup" aria-label="View mode">
          {VIEWS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={view === value}
              aria-label={label}
              title={label}
              onClick={() => onViewChange(value)}
              className={clsx(
                'flex h-8 w-9 items-center justify-center rounded',
                view === value
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5',
              )}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
