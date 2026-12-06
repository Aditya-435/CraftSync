import { PackagePlus, PencilLine } from 'lucide-react';
import { Drawer } from '@/components/ui/Drawer';
import { useToast } from '@/context/ToastContext';
import { useCreateProduct, useUpdateProduct } from '@/hooks/useProducts';
import type { Category } from '@/lib/constants';
import type { ProductFormValues } from '@/lib/schemas';
import type { Product } from '@/types';
import { ProductForm } from './ProductForm';

interface ProductDrawerProps {
  open: boolean;
  product: Product | null;
  defaultCategory: Category;
  onClose: () => void;
}

export function ProductDrawer({ open, product, defaultCategory, onClose }: ProductDrawerProps) {
  const toast = useToast();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const isEdit = product !== null;

  const handleSubmit = async (values: ProductFormValues) => {
    try {
      if (isEdit) {
        await updateProduct.mutateAsync({ id: product._id, payload: values });
        toast.success('Product updated', `${values.name} has been saved.`);
      } else {
        await createProduct.mutateAsync(values);
        toast.success('Product created', `${values.name} was added to the inventory.`);
      }
      onClose();
    } catch (error) {
      toast.error(isEdit ? 'Could not update product' : 'Could not create product', (error as Error).message);
      throw error;
    }
  };

  const Icon = isEdit ? PencilLine : PackagePlus;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit product' : 'Add product'}
      subtitle={isEdit ? `Update the details for ${product.sku}` : 'Create a new item in your inventory'}
      icon={
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
          <Icon className="h-5 w-5" />
        </span>
      }
    >
      
      <ProductForm
        key={product?._id ?? 'new'}
        product={product}
        defaultCategory={defaultCategory}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Drawer>
  );
}
