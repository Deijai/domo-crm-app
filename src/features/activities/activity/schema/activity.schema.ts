import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const activitySchema = z.object({
  typeId: idSchema,
  title: z.string().min(2),
  description: z.string().optional(),
  customerId: idSchema.optional(),
  leadId: idSchema.optional(),
  opportunityId: idSchema.optional(),
  proposalId: idSchema.optional(),
  orderId: idSchema.optional(),
  ownerId: idSchema,
  startAt: z.string().optional(),
  dueAt: z.string().optional(),
  completedAt: z.string().optional(),
  priority: z.enum(['low','medium','high','urgent']).default('medium'),
  status: z.enum(['pending','in_progress','completed','canceled','overdue']).default('pending'),
});

export type ActivityFormData = z.infer<typeof activitySchema>;
