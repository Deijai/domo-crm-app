import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const leadStatusSchema = z.object({
  name: z.string().min(2),
  orderIndex: z.number().int().default(0),
  color: z.string().optional(),
  isConverted: z.boolean().default(false),
  isLost: z.boolean().default(false),
  active: z.boolean().default(true),
});

export type LeadStatusFormData = z.infer<typeof leadStatusSchema>;
