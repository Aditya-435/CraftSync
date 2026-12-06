import type { Category } from '@/lib/constants';
import type { ProductFormValues } from '@/lib/schemas';

export interface FieldError {
  field: string;
  message: string;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data: T;
  errors?: FieldError[];
}

export interface Product {
  _id: string;
  name: string;
  description?: string;
  sku: string;
  price: number;
  quantity: number;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export type ProductPayload = ProductFormValues;

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ProductListEnvelope extends ApiEnvelope<Product[]> {
  meta: { pagination: PaginationMeta };
}

export interface ProductListResult {
  items: Product[];
  pagination: PaginationMeta;
}

export interface ProductListParams {
  search?: string;
  category?: Category;
  sortBy: 'name' | 'price' | 'quantity' | 'createdAt';
  order: 'asc' | 'desc';
  page: number;
  limit: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface AuthSession {
  user: User;
  token: string;
}

export type ViewMode = 'table' | 'grid';
