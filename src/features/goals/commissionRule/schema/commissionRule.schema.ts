import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const commissionRuleSchema = z.object({
  name: z.string().min(2),
  type: z.enum(['percentage','fixed','tiered']),
  percentage: z.number().optional(),
  fixedValue: z.number().optional(),
  active: z.boolean().default(true),
});

export type CommissionRuleFormData = z.infer<typeof commissionRuleSchema>;
