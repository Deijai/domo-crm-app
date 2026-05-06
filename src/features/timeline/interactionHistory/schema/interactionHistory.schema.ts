import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const interactionHistorySchema = z.object({
  entityType: z.string().min(1),
  entityId: idSchema,
  type: z.string().min(1),
  title: z.string().min(2),
  description: z.string().optional(),
  createdBy: idSchema,
});

export type InteractionHistoryFormData = z.infer<typeof interactionHistorySchema>;
