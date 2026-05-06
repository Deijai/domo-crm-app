import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const productSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(2),
  description: z.string().optional(),
  categoryId: idSchema.optional(),
  brandId: idSchema.optional(),
  unit: z.string().min(1),
  barcode: z.string().optional(),
  costPrice: z.number().default(0),
  salePrice: z.number().default(0),
  stockQuantity: z.number().default(0),
  active: z.boolean().default(true),
});

export type ProductFormData = z.infer<typeof productSchema>;
