import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const priceTableSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  validFrom: z.string().optional(),
  validTo: z.string().optional(),
  active: z.boolean().default(true),
});

export type PriceTableFormData = z.infer<typeof priceTableSchema>;
