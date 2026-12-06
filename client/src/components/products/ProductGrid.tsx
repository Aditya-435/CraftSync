import { formatCurrency, formatNumber } from '@/lib/format';
import type { Product } from '@/types';
import { CategoryChip } from './CategoryChip';
import { ProductActions, type ProductActionHandlers } from './ProductActions';
import { StockBadge } from './StockBadge';

interface ProductGridProps extends ProductActionHandlers {
  products: Product[];
}

export function ProductGrid({ products, onEdit, onDelete }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <li key={product._id} className="rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-obsidian-900">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate font-medium">{product.name}</h3>
              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{product.sku}</p>
            </div>
            <CategoryChip category={product.category} />
          </div>
          {product.description && (
            <p className="mt-3 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{product.description}</p>
          )}
          <div className="mt-4 flex items-end justify-between gap-2">
            <div>
              <p className="text-lg font-semibold tabular-nums">{formatCurrency(product.price)}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>{formatNumber(product.quantity)} units</span>
                <StockBadge quantity={product.quantity} />
              </div>
            </div>
            <ProductActions product={product} onEdit={onEdit} onDelete={onDelete} />
          </div>
        </li>
      ))}
    </ul>
  );
}
