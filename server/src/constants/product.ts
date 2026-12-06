export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Grocery',
  'Furniture',
  'Home Decor',
  'Accessories',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const SORTABLE_FIELDS = ['name', 'price', 'quantity', 'createdAt'] as const;
export type SortableField = (typeof SORTABLE_FIELDS)[number];

export const SORT_ORDERS = ['asc', 'desc'] as const;
export type SortOrder = (typeof SORT_ORDERS)[number];

export const DEFAULT_PAGE_LIMIT = 10;
export const MAX_PAGE_LIMIT = 100;
