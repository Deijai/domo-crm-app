import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const noteSchema = z.object({
  entityType: z.string().min(1),
  entityId: idSchema,
  content: z.string().min(1),
  createdBy: idSchema,
});

export type NoteFormData = z.infer<typeof noteSchema>;
