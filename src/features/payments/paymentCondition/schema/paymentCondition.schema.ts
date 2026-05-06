import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const paymentConditionSchema = z.object({
  name: z.string().min(2),
  installments: z.number().int().default(1),
  intervalDays: z.number().int().default(0),
  active: z.boolean().default(true),
});

export type PaymentConditionFormData = z.infer<typeof paymentConditionSchema>;
