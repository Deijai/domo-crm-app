import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const followUpSchema = z.object({
  activityId: idSchema.optional(),
  customerId: idSchema.optional(),
  leadId: idSchema.optional(),
  opportunityId: idSchema.optional(),
  ownerId: idSchema,
  scheduledAt: z.string(),
  notes: z.string().optional(),
  completed: z.boolean().default(false),
  completedAt: z.string().optional(),
});

export type FollowUpFormData = z.infer<typeof followUpSchema>;
