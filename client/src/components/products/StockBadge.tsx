import clsx from 'clsx';
import { LOW_STOCK_THRESHOLD } from '@/lib/constants';

const LEVELS = {
  out: { label: 'Out of stock', tone: 'bg-rose-500/10 text-rose-600 ring-rose-500/25 dark:text-rose-400', dot: 'bg-rose-500' },
  low: { label: 'Low stock', tone: 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-400', dot: 'bg-amber-500' },
  ok: { label: 'In stock', tone: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400', dot: 'bg-emerald-500' },
} as const;

const levelFor = (quantity: number) => {
  if (quantity === 0) return LEVELS.out;
  if (quantity <= LOW_STOCK_THRESHOLD) return LEVELS.low;
  return LEVELS.ok;
};

export function StockBadge({ quantity }: { quantity: number }) {
  const level = levelFor(quantity);

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        level.tone,
      )}
    >
      <span className={clsx('inline-flex h-1.5 w-1.5 rounded-full', level.dot)} />
      {level.label}
    </span>
  );
}
