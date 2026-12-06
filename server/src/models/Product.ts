import { Schema, model, type InferSchemaType, type HydratedDocument } from 'mongoose';
import { PRODUCT_CATEGORIES } from '../constants/product';

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name must be at most 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description must be at most 500 characters'],
    },
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      trim: true,
      uppercase: true,
      unique: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be greater than or equal to 0'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity must be greater than or equal to 0'],
      default: 0,
      validate: {
        validator: Number.isInteger,
        message: 'Quantity must be a whole number',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: {
        values: [...PRODUCT_CATEGORIES],
        message: `Category must be one of: ${PRODUCT_CATEGORIES.join(', ')}`,
      },
    },
  },
  { timestamps: true, versionKey: false },
);

productSchema.index({ category: 1, createdAt: -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ price: 1 });
productSchema.index({ name: 1 });
productSchema.index({ quantity: 1 });

export type ProductAttrs = InferSchemaType<typeof productSchema>;
export type ProductDocument = HydratedDocument<ProductAttrs>;

export const Product = model('Product', productSchema);
