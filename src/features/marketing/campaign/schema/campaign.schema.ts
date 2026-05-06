import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const campaignSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  budget: z.number().default(0),
  status: z.enum(['draft','active','paused','finished','canceled']).default('draft'),
});

export type CampaignFormData = z.infer<typeof campaignSchema>;
