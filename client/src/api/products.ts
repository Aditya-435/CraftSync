import type {
  ApiEnvelope,
  Product,
  ProductListEnvelope,
  ProductListParams,
  ProductListResult,
  ProductPayload,
} from '@/types';
import { http } from './http';

export const productApi = {
  async list(params: ProductListParams): Promise<ProductListResult> {
    const { data } = await http.get<ProductListEnvelope>('/products', { params });
    return { items: data.data, ...data.meta };
  },

  async create(payload: ProductPayload) {
    const { data } = await http.post<ApiEnvelope<Product>>('/products', payload);
    return data.data;
  },

  async update(id: string, payload: ProductPayload) {
    const { data } = await http.put<ApiEnvelope<Product>>(`/products/${id}`, payload);
    return data.data;
  },

  async remove(id: string) {
    const { data } = await http.delete<ApiEnvelope<Product>>(`/products/${id}`);
    return data.data;
  },
};
