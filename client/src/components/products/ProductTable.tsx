import { formatCurrency, formatNumber } from '@/lib/format';
import type { Product } from '@/types';
import { CategoryChip } from './CategoryChip';
import { ProductActions, type ProductActionHandlers } from './ProductActions';
import { StockBadge } from './StockBadge';

interface ProductTableProps extends ProductActionHandlers {
  products: Product[];
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-obsidian-900">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Product</th>
              <th scope="col" className="px-4 py-3 font-medium">SKU</th>
              <th scope="col" className="px-4 py-3 font-medium">Category</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Price</th>
              <th scope="col" className="px-4 py-3 font-medium">Stock</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-white/10">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-slate-50 dark:hover:bg-white/5">
                <td className="px-4 py-3">
                  <div className="min-w-0 max-w-xs">
                    <p className="truncate font-medium">{product.name}</p>
                    {product.description && (
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">{product.description}</p>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{product.sku}</td>
                <td className="px-4 py-3"><CategoryChip category={product.category} /></td>
                <td className="px-4 py-3 text-right font-medium tabular-nums">{formatCurrency(product.price)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 font-medium tabular-nums">{formatNumber(product.quantity)}</span>
                    <StockBadge quantity={product.quantity} />
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <ProductActions product={product} onEdit={onEdit} onDelete={onDelete} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
