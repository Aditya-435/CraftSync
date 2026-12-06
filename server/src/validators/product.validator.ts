import { z } from 'zod';
import {
  DEFAULT_PAGE_LIMIT,
  MAX_PAGE_LIMIT,
  PRODUCT_CATEGORIES,
  SORTABLE_FIELDS,
  SORT_ORDERS,
} from '../constants/product';
import { emptyToUndefined } from './common.validator';

const normalizeCategory = (value: unknown) =>
  typeof value === 'string'
    ? (PRODUCT_CATEGORIES.find((c) => c.toLowerCase() === value.trim().toLowerCase()) ?? value)
    : value;

const categorySchema = z.preprocess(
  normalizeCategory,
  z.enum(PRODUCT_CATEGORIES, {
    errorMap: (issue, ctx) => ({
      message:
        issue.code === 'invalid_type' && ctx.data === undefined
          ? 'Category is required'
          : `Category must be one of: ${PRODUCT_CATEGORIES.join(', ')}`,
    }),
  }),
);

const nameSchema = z
  .string({ required_error: 'Name is required', invalid_type_error: 'Name must be a string' })
  .trim()
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name must be at most 100 characters');

const descriptionSchema = z
  .string({ invalid_type_error: 'Description must be a string' })
  .trim()
  .max(500, 'Description must be at most 500 characters');

const skuSchema = z
  .string({ required_error: 'SKU is required', invalid_type_error: 'SKU must be a string' })
  .trim()
  .min(1, 'SKU is required')
  .max(50, 'SKU must be at most 50 characters')
  .regex(/^[A-Za-z0-9._-]+$/, 'SKU may only contain letters, numbers, dots, hyphens and underscores')
  .transform((sku) => sku.toUpperCase());

const priceSchema = z
  .number({ required_error: 'Price is required', invalid_type_error: 'Price must be a number' })
  .finite('Price must be a finite number')
  .min(0, 'Price must be greater than or equal to 0');

const quantitySchema = z
  .number({ required_error: 'Quantity is required', invalid_type_error: 'Quantity must be a number' })
  .int('Quantity must be a whole number')
  .min(0, 'Quantity must be greater than or equal to 0');

export const createProductSchema = z.object({
  name: nameSchema,
  description: descriptionSchema.optional(),
  sku: skuSchema,
  price: priceSchema,
  quantity: quantitySchema.default(0),
  category: categorySchema,
});

export const updateProductSchema = createProductSchema
  .partial()
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: 'Provide at least one field to update',
  });

export const listProductsQuerySchema = z.object({
  search: z.preprocess(
    emptyToUndefined,
    z.string({ invalid_type_error: 'search must be a string' }).trim().max(100).optional(),
  ),
  category: z.preprocess(
    (value) => (typeof value === 'string' && value.trim().toLowerCase() === 'all' ? undefined : emptyToUndefined(value)),
    categorySchema.optional(),
  ),
  sortBy: z
    .enum(SORTABLE_FIELDS, {
      errorMap: () => ({ message: `sortBy must be one of: ${SORTABLE_FIELDS.join(', ')}` }),
    })
    .default('createdAt'),
  order: z
    .enum(SORT_ORDERS, { errorMap: () => ({ message: 'order must be "asc" or "desc"' }) })
    .default('desc'),
  page: z.coerce
    .number({ invalid_type_error: 'page must be a number' })
    .int('page must be a whole number')
    .min(1, 'page must be at least 1')
    .default(1),
  limit: z.coerce
    .number({ invalid_type_error: 'limit must be a number' })
    .int('limit must be a whole number')
    .min(1, 'limit must be at least 1')
    .max(MAX_PAGE_LIMIT, `limit must be at most ${MAX_PAGE_LIMIT}`)
    .default(DEFAULT_PAGE_LIMIT),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ListProductsQuery = z.infer<typeof listProductsQuerySchema>;
