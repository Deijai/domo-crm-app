import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const attachmentSchema = z.object({
  entityType: z.string().min(1),
  entityId: idSchema,
  fileName: z.string().min(1),
  fileUrl: z.string().url(),
  mimeType: z.string().optional(),
  sizeBytes: z.number().optional(),
  uploadedBy: idSchema,
});

export type AttachmentFormData = z.infer<typeof attachmentSchema>;
