import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const errorLogSchema = z.object({
  userId: idSchema.optional(),
  source: z.string().optional(),
  message: z.string().min(1),
  stackTrace: z.string().optional(),
  metadata: z.record(z.unknown()).default({}),
});

export type ErrorLogFormData = z.infer<typeof errorLogSchema>;
