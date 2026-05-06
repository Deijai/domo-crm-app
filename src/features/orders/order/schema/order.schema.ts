import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const orderSchema = z.object({
  number: z.string().min(1),
  customerId: idSchema,
  opportunityId: idSchema.optional(),
  proposalId: idSchema.optional(),
  sellerId: idSchema,
  status: z.enum(['draft','pending','approved','rejected','invoiced','canceled']).default('draft'),
  issueDate: z.string(),
  deliveryDate: z.string().optional(),
  subtotal: z.number().default(0),
  discountTotal: z.number().default(0),
  taxTotal: z.number().default(0),
  total: z.number().default(0),
  paymentConditionId: idSchema.optional(),
  paymentMethodId: idSchema.optional(),
  notes: z.string().optional(),
  erpId: z.string().optional(),
  syncedAt: z.string().optional(),
});

export type OrderFormData = z.infer<typeof orderSchema>;
