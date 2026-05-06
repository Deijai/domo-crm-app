import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const serviceSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(2),
  description: z.string().optional(),
  salePrice: z.number().default(0),
  active: z.boolean().default(true),
});

export type ServiceFormData = z.infer<typeof serviceSchema>;
