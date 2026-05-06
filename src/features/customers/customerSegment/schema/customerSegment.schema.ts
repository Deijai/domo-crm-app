import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const customerSegmentSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  active: z.boolean().default(true),
});

export type CustomerSegmentFormData = z.infer<typeof customerSegmentSchema>;
