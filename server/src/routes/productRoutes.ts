import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from '../controllers/product.controller';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { idParamsSchema } from '../validators/common.validator';
import {
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
} from '../validators/product.validator';

const router = Router();

router
  .route('/')
  .get(validate({ query: listProductsQuerySchema }), listProducts)
  .post(requireAuth, validate({ body: createProductSchema }), createProduct);

router
  .route('/:id')
  .all(validate({ params: idParamsSchema }))
  .get(getProduct)
  .put(requireAuth, validate({ body: updateProductSchema }), updateProduct)
  .delete(requireAuth, deleteProduct);

export default router;
