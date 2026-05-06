import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const priceTableItemSchema = z.object({
  priceTableId: idSchema,
  productId: idSchema.optional(),
  serviceId: idSchema.optional(),
  price: z.number().min(0),
  minQuantity: z.number().default(1),
  maxDiscountPercent: z.number().default(0),
}).refine((data) => Boolean(data.productId || data.serviceId), { message: 'Informe produto ou serviço.', path: ['productId'] });

export type PriceTableItemFormData = z.infer<typeof priceTableItemSchema>;
