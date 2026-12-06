import { Dialog } from '@/components/ui/Dialog';
import { useToast } from '@/context/ToastContext';
import { useDeleteProduct } from '@/hooks/useProducts';
import type { Product } from '@/types';

interface DeleteProductDialogProps {
  open: boolean;
  product: Product | null;
  onClose: () => void;
}

export function DeleteProductDialog({ open, product, onClose }: DeleteProductDialogProps) {
  const toast = useToast();
  const deleteProduct = useDeleteProduct();

  const confirm = () => {
    if (!product) return;
    onClose();
    deleteProduct.mutate(product._id, {
      onSuccess: () => toast.success('Product deleted', `${product.name} was removed from the inventory.`),
      onError: (error) => toast.error('Could not delete product', error.message),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} labelledBy="delete-title">
      {product && (
        <div className="p-6">
          <h2 id="delete-title" className="text-lg font-semibold">
            Delete this product?
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            This permanently removes it from the inventory. This action cannot be undone.
          </p>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <p className="truncate font-medium">{product.name}</p>
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{product.sku}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{product.category}</p>
          </div>

          <div className="mt-6 flex gap-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1" autoFocus>
              Cancel
            </button>
            <button type="button" onClick={confirm} className="btn-danger flex-1">
              Delete product
            </button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
