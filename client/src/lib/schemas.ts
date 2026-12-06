import { z } from 'zod';
import { CATEGORIES } from './constants';

export const productFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be at most 100 characters'),
  sku: z
    .string()
    .trim()
    .min(1, 'SKU is required')
    .max(50, 'SKU must be at most 50 characters')
    .regex(/^[A-Za-z0-9._-]+$/, 'Use letters, numbers, dots, hyphens or underscores only'),
  category: z.enum(CATEGORIES, { errorMap: () => ({ message: 'Select a category' }) }),
  price: z
    .number({ invalid_type_error: 'Price is required' })
    .min(0, 'Price cannot be negative'),
  quantity: z
    .number({ invalid_type_error: 'Quantity is required' })
    .int('Quantity must be a whole number')
    .min(0, 'Quantity cannot be negative'),
  description: z.string().trim().max(500, 'Description must be at most 500 characters'),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(60),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
