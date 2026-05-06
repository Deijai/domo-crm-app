import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const changeLogSchema = z.object({
  entityType: z.string().min(1),
  entityId: idSchema,
  fieldName: z.string().optional(),
  oldValue: z.string().optional(),
  newValue: z.string().optional(),
  changedBy: idSchema.optional(),
});

export type ChangeLogFormData = z.infer<typeof changeLogSchema>;
