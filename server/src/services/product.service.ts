import { productRepository } from '../repositories/product.repository';
import type { PaginationMeta } from '../types/api';
import { ApiError } from '../utils/ApiError';
import type {
  CreateProductInput,
  ListProductsQuery,
  UpdateProductInput,
} from '../validators/product.validator';

const notFound = (id: string) => ApiError.notFound(`Product with id "${id}" was not found`);

export const productService = {
  async listProducts({ search, category, sortBy, order, page, limit }: ListProductsQuery) {
    const criteria = { search, category };

    const [items, total] = await Promise.all([
      productRepository.findMany(criteria, { sortBy, order, skip: (page - 1) * limit, limit }),
      productRepository.countMany(criteria),
    ]);

    const totalPages = Math.ceil(total / limit);
    const pagination: PaginationMeta = {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };

    return { items, pagination };
  },

  async getProduct(id: string) {
    const product = await productRepository.findById(id);
    if (!product) throw notFound(id);
    return product;
  },

  createProduct(data: CreateProductInput) {
    return productRepository.create(data);
  },

  async updateProduct(id: string, data: UpdateProductInput) {
    const product = await productRepository.updateById(id, data);
    if (!product) throw notFound(id);
    return product;
  },

  async deleteProduct(id: string) {
    const product = await productRepository.deleteById(id);
    if (!product) throw notFound(id);
    return product;
  },
};
