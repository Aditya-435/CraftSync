export const CATEGORIES = ['Electronics', 'Clothing', 'Grocery', 'Furniture', 'Books', 'Other'] as const;
export type Category = (typeof CATEGORIES)[number];
export type CategoryFilter = 'All' | Category;
export const LOW_STOCK_THRESHOLD = 5;

export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50] as const;
export const DEFAULT_PAGE_SIZE = 10;
export const SEARCH_DEBOUNCE_MS = 300;

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest', sortBy: 'createdAt', order: 'desc' },
  { value: 'price-asc', label: 'Price: Low to High', sortBy: 'price', order: 'asc' },
  { value: 'price-desc', label: 'Price: High to Low', sortBy: 'price', order: 'desc' },
  { value: 'stock-asc', label: 'Stock: Low to High', sortBy: 'quantity', order: 'asc' },
  { value: 'name-asc', label: 'Name: A–Z', sortBy: 'name', order: 'asc' },
] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];
export type SortOptionValue = SortOption['value'];

export const DEMO_CREDENTIALS = {
  email: import.meta.env.VITE_DEMO_EMAIL || 'admin@craftsync.dev',
  password: import.meta.env.VITE_DEMO_PASSWORD || 'Admin@12345',
};

export const STORAGE_KEYS = {
  token: 'craftsync.token',
  theme: 'craftsync.theme',
} as const;
