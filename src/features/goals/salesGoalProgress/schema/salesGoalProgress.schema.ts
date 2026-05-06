import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const salesGoalProgressSchema = z.object({
  salesGoalId: idSchema,
  currentValue: z.number().default(0),
  currentQuantity: z.number().int().default(0),
  progressPercent: z.number().default(0),
  calculatedAt: z.string().optional(),
});

export type SalesGoalProgressFormData = z.infer<typeof salesGoalProgressSchema>;
