import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const productCategorySchema = z.object({
  name: z.string().min(2),
  parentId: idSchema.optional(),
  active: z.boolean().default(true),
});

export type ProductCategoryFormData = z.infer<typeof productCategorySchema>;
