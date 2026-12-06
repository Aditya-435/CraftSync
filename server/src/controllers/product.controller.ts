import { productService } from '../services/product.service';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import type { ListProductsQuery } from '../validators/product.validator';


export const listProducts = asyncHandler(async (req, res) => {
  const query = req.query as unknown as ListProductsQuery;
  const { items, pagination } = await productService.listProducts(query);
  sendSuccess(res, 200, items, { meta: { pagination } });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await productService.getProduct(req.params.id);
  sendSuccess(res, 200, product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body);
  sendSuccess(res, 201, product, { message: 'Product created successfully' });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  sendSuccess(res, 200, product, { message: 'Product updated successfully' });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await productService.deleteProduct(req.params.id);
  sendSuccess(res, 200, product, { message: 'Product deleted successfully' });
});
