import { Plus, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { StatePanel } from '@/components/feedback/StatePanel';
import { CategoryTabs } from '@/components/products/CategoryTabs';
import { DeleteProductDialog } from '@/components/products/DeleteProductDialog';
import { Pagination } from '@/components/products/Pagination';
import { ProductDrawer } from '@/components/products/ProductDrawer';
import { ProductGrid } from '@/components/products/ProductGrid';
import { GridSkeleton, TableSkeleton } from '@/components/products/ProductSkeletons';
import { ProductTable } from '@/components/products/ProductTable';
import { ProductToolbar } from '@/components/products/ProductToolbar';
import { useAuth } from '@/context/AuthContext';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useProducts } from '@/hooks/useProducts';
import {
  DEFAULT_PAGE_SIZE,
  SEARCH_DEBOUNCE_MS,
  SORT_OPTIONS,
  type CategoryFilter,
  type SortOptionValue,
} from '@/lib/constants';
import type { Product, ProductListParams, ViewMode } from '@/types';

interface OverlayState {
  open: boolean;
  product: Product | null;
}

const CLOSED: OverlayState = { open: false, product: null };
const isSmallScreen = () => window.matchMedia('(max-width: 767px)').matches;

export function InventoryPage() {
  const { requireAuth } = useAuth();

  const [searchInput, setSearchInput] = useState('');
  const search = useDebouncedValue(searchInput.trim(), SEARCH_DEBOUNCE_MS);
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [sort, setSort] = useState<SortOptionValue>('newest');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_PAGE_SIZE);
  const [view, setView] = useState<ViewMode>(() => (isSmallScreen() ? 'grid' : 'table'));
  const [drawer, setDrawer] = useState<OverlayState>(CLOSED);
  const [deletion, setDeletion] = useState<OverlayState>(CLOSED);

  useEffect(() => setPage(1), [search]);

  const params = useMemo<ProductListParams>(() => {
    const { sortBy, order } = SORT_OPTIONS.find((option) => option.value === sort) ?? SORT_OPTIONS[0];
    return {
      search: search || undefined,
      category: category === 'All' ? undefined : category,
      sortBy,
      order,
      page,
      limit,
    };
  }, [search, category, sort, page, limit]);

  const { data, isPending, isError, error, refetch, isFetching, isPlaceholderData } = useProducts(params);

  useEffect(() => {
    const totalPages = data?.pagination.totalPages ?? 0;
    if (totalPages > 0 && page > totalPages) setPage(totalPages);
  }, [data, page]);

  const changeCategory = (value: CategoryFilter) => {
    setCategory(value);
    setPage(1);
  };
  const changeSort = (value: SortOptionValue) => {
    setSort(value);
    setPage(1);
  };
  const changeLimit = (value: number) => {
    setLimit(value);
    setPage(1);
  };
  const clearFilters = () => {
    setSearchInput('');
    changeCategory('All');
  };

  const openCreate = () => requireAuth(() => setDrawer({ open: true, product: null }));
  const openEdit = useCallback(
    (product: Product) => requireAuth(() => setDrawer({ open: true, product })),
    [requireAuth],
  );
  const openDelete = useCallback(
    (product: Product) => requireAuth(() => setDeletion({ open: true, product })),
    [requireAuth],
  );
  const closeDrawer = useCallback(() => setDrawer((state) => ({ ...state, open: false })), []);
  const closeDeletion = useCallback(() => setDeletion((state) => ({ ...state, open: false })), []);

  const items = data?.items ?? [];
  const hasFilters = Boolean(search) || category !== 'All';

  let status: 'loading' | 'error' | 'empty' | 'list';
  if (isPending) status = 'loading';
  else if (isError) status = 'error';
  else if (items.length === 0) status = 'empty';
  else status = 'list';

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return view === 'table' ? <TableSkeleton rows={Math.min(limit, 8)} /> : <GridSkeleton count={Math.min(limit, 8)} />;
      case 'error':
        return (
          <StatePanel
            variant="error"
            title="Unable to load products"
            description={error?.message ?? 'Something went wrong while loading products.'}
            action={
              <button type="button" onClick={() => refetch()} className="btn-primary">
                <RefreshCw className="h-4 w-4" /> Try again
              </button>
            }
          />
        );
      case 'empty':
        return hasFilters ? (
          <StatePanel
            variant="no-results"
            title="No products found"
            description="Try changing your search or category filter."
            action={
              <button type="button" onClick={clearFilters} className="btn-secondary">
                Clear filters
              </button>
            }
          />
        ) : (
          <StatePanel
            variant="empty"
            title="No products yet"
            description="Add a product to get started."
            action={
              <button type="button" onClick={openCreate} className="btn-primary">
                <Plus className="h-4 w-4" /> Add product
              </button>
            }
          />
        );
      case 'list':
        return view === 'table' ? (
          <ProductTable products={items} onEdit={openEdit} onDelete={openDelete} />
        ) : (
          <ProductGrid products={items} onEdit={openEdit} onDelete={openDelete} />
        );
    }
  };

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Products</h1>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      <section aria-label="Products" className="space-y-4">
        <ProductToolbar
          search={searchInput}
          onSearchChange={setSearchInput}
          isSearching={searchInput.trim() !== search || (isFetching && isPlaceholderData)}
          sort={sort}
          onSortChange={changeSort}
          view={view}
          onViewChange={setView}
        />
        <CategoryTabs value={category} onChange={changeCategory} />
        {renderContent()}
        {data && status === 'list' && (
          <Pagination pagination={data.pagination} onPageChange={setPage} onLimitChange={changeLimit} />
        )}
      </section>

      <ProductDrawer
        open={drawer.open}
        product={drawer.product}
        defaultCategory={category === 'All' ? 'Electronics' : category}
        onClose={closeDrawer}
      />
      <DeleteProductDialog open={deletion.open} product={deletion.product} onClose={closeDeletion} />
    </main>
  );
}
