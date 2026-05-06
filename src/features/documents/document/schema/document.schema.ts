import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const documentSchema = z.object({
  documentTypeId: idSchema.optional(),
  entityType: z.string().optional(),
  entityId: idSchema.optional(),
  title: z.string().min(2),
  fileUrl: z.string().url(),
  mimeType: z.string().optional(),
  sizeBytes: z.number().optional(),
  createdBy: idSchema,
});

export type DocumentFormData = z.infer<typeof documentSchema>;
