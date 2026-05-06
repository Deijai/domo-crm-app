import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const commissionSchema = z.object({
  userId: idSchema,
  orderId: idSchema.optional(),
  commissionRuleId: idSchema.optional(),
  baseValue: z.number().default(0),
  commissionValue: z.number().default(0),
  status: z.enum(['pending','approved','paid','canceled']).default('pending'),
  calculatedAt: z.string().optional(),
  paidAt: z.string().optional(),
});

export type CommissionFormData = z.infer<typeof commissionSchema>;
