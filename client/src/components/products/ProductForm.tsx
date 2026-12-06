import { zodResolver } from '@hookform/resolvers/zod';
import clsx from 'clsx';
import { DollarSign, Wand2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { ApiError } from '@/api/http';
import { Spinner } from '@/components/feedback/Spinner';
import { Field } from '@/components/ui/Field';
import { CATEGORIES, type Category } from '@/lib/constants';
import { formatCurrency } from '@/lib/format';
import { productFormSchema, type ProductFormValues } from '@/lib/schemas';
import { generateSku } from '@/lib/sku';
import type { Product } from '@/types';
import { StockBadge } from './StockBadge';

const DESCRIPTION_MAX = 500;
const FORM_FIELDS = Object.keys(productFormSchema.shape) as (keyof ProductFormValues)[];

interface ProductFormProps {
  product: Product | null;
  defaultCategory: Category;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  onCancel: () => void;
}

const toFormValues = (product: Product | null, defaultCategory: Category) =>
  product
    ? {
        name: product.name,
        sku: product.sku,
        category: product.category,
        price: product.price,
        quantity: product.quantity,
        description: product.description ?? '',
      }
    : { name: '', sku: '', category: defaultCategory, quantity: 0, description: '' };

const isFormField = (field: string): field is keyof ProductFormValues =>
  (FORM_FIELDS as string[]).includes(field);

export function ProductForm({ product, defaultCategory, onSubmit, onCancel }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: toFormValues(product, defaultCategory),
    mode: 'onTouched',
  });

  const [name, sku, category, price, quantity, description] = watch([
    'name',
    'sku',
    'category',
    'price',
    'quantity',
    'description',
  ]);

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values);
    } catch (error) {
      if (error instanceof ApiError) {
        error.fieldErrors.forEach(({ field, message }) => {
          if (isFormField(field)) setError(field, { message }, { shouldFocus: true });
        });
      }
    }
  });

  const fillGeneratedSku = () =>
    setValue('sku', generateSku(name, category), { shouldValidate: true, shouldDirty: true });

  const describedBy = (field: keyof ProductFormValues) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
        <div className="glass p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500">Product preview</p>
          <p className="mt-1 truncate font-semibold">{name.trim() || 'Untitled product'}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono">{sku.trim().toUpperCase() || 'SKU-—'}</span>
            <span>·</span>
            <span>{category}</span>
            <span>·</span>
            <span className="font-medium text-slate-900 dark:text-white">
              {Number.isFinite(price) ? formatCurrency(price) : '$—'}
            </span>
            {Number.isInteger(quantity) && quantity >= 0 && <StockBadge quantity={quantity} />}
          </div>
        </div>

        <Field label="Product name" htmlFor="name" error={errors.name?.message} required>
          <input
            id="name"
            className="input"
            placeholder="e.g. Aurora Wireless Headphones"
            autoFocus
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            {...register('name')}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="SKU"
            htmlFor="sku"
            error={errors.sku?.message}
            required
            hint={
              <button
                type="button"
                onClick={fillGeneratedSku}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                <Wand2 className="h-3.5 w-3.5" /> Generate
              </button>
            }
          >
            <input
              id="sku"
              className="input font-mono uppercase"
              placeholder="ELE-AWH-1001"
              aria-invalid={Boolean(errors.sku)}
              aria-describedby={describedBy('sku')}
              {...register('sku')}
            />
          </Field>

          <Field label="Category" htmlFor="category" error={errors.category?.message} required>
            <select
              id="category"
              className="input cursor-pointer"
              aria-invalid={Boolean(errors.category)}
              {...register('category')}
            >
              {CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Price (USD)" htmlFor="price" error={errors.price?.message} required>
            <div className="relative">
              <DollarSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="price"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                className="input pl-9 tabular-nums"
                placeholder="0.00"
                aria-invalid={Boolean(errors.price)}
                aria-describedby={describedBy('price')}
                {...register('price', { valueAsNumber: true })}
              />
            </div>
          </Field>

          <Field label="Quantity" htmlFor="quantity" error={errors.quantity?.message} required>
            <input
              id="quantity"
              type="number"
              inputMode="numeric"
              step="1"
              min="0"
              className="input tabular-nums"
              placeholder="0"
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={describedBy('quantity')}
              {...register('quantity', { valueAsNumber: true })}
            />
          </Field>
        </div>

        <Field
          label="Description"
          htmlFor="description"
          error={errors.description?.message}
          hint={
            <span
              className={clsx(
                'text-xs tabular-nums',
                description.length > DESCRIPTION_MAX ? 'text-rose-500' : 'text-slate-400',
              )}
            >
              {description.length}/{DESCRIPTION_MAX}
            </span>
          }
        >
          <textarea
            id="description"
            rows={4}
            className="input resize-none"
            placeholder="Optional details: materials, dimensions, notes…"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={describedBy('description')}
            {...register('description')}
          />
        </Field>
      </div>

      <footer className="flex gap-3 border-t border-slate-200 px-6 py-4 dark:border-white/[0.07]">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">
          Cancel
        </button>
        <button type="submit" disabled={isSubmitting || (product !== null && !isDirty)} className="btn-primary flex-1">
          {isSubmitting && <Spinner />}
          {product ? 'Save changes' : 'Create product'}
        </button>
      </footer>
    </form>
  );
}
