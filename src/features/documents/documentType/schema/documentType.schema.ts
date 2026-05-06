import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const documentTypeSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  active: z.boolean().default(true),
});

export type DocumentTypeFormData = z.infer<typeof documentTypeSchema>;
