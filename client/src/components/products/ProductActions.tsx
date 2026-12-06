import { Pencil, Trash2 } from 'lucide-react';
import type { Product } from '@/types';

export interface ProductActionHandlers {
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductActions({ product, onEdit, onDelete }: ProductActionHandlers & { product: Product }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={() => onEdit(product)}
        className="icon-btn hover:!text-indigo-600 dark:hover:!text-indigo-400"
        aria-label={`Edit ${product.name}`}
        title="Edit"
      >
        <Pencil className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => onDelete(product)}
        className="icon-btn hover:!bg-rose-500/10 hover:!text-rose-600 dark:hover:!text-rose-400"
        aria-label={`Delete ${product.name}`}
        title="Delete"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
