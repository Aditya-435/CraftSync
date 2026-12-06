import type { FilterQuery } from 'mongoose';
import {
  type ProductCategory,
  type SortableField,
  type SortOrder,
} from '../constants/product';
import { Product, type ProductAttrs } from '../models/Product';
import type { CreateProductInput, UpdateProductInput } from '../validators/product.validator';

export interface ProductSearchCriteria {
  search?: string;
  category?: ProductCategory;
}

export interface ProductPageOptions {
  sortBy: SortableField;
  order: SortOrder;
  skip: number;
  limit: number;
}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildFilter = ({ search, category }: ProductSearchCriteria): FilterQuery<ProductAttrs> => {
  const filter: FilterQuery<ProductAttrs> = {};
  if (category) filter.category = category;
  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ name: pattern }, { sku: pattern }];
  }
  return filter;
};

export const productRepository = {
  create(data: CreateProductInput) {
    return Product.create(data);
  },

  findById(id: string) {
    return Product.findById(id).lean();
  },

  findMany(criteria: ProductSearchCriteria, { sortBy, order, skip, limit }: ProductPageOptions) {
    const direction = order === 'asc' ? 1 : -1;
    return (
      Product.find(buildFilter(criteria))
        .sort({ [sortBy]: direction, _id: direction })
        .skip(skip)
        .limit(limit)
        .lean()
    );
  },

  countMany(criteria: ProductSearchCriteria) {
    return Product.countDocuments(buildFilter(criteria));
  },

  updateById(id: string, data: UpdateProductInput) {
    return Product.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
      context: 'query',
    }).lean();
  },

  deleteById(id: string) {
    return Product.findByIdAndDelete(id).lean();
  },
};
