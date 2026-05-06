import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const paymentMethodSchema = z.object({
  name: z.string().min(2),
  type: z.string().min(1),
  active: z.boolean().default(true),
});

export type PaymentMethodFormData = z.infer<typeof paymentMethodSchema>;
