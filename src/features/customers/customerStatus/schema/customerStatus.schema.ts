import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const customerStatusSchema = z.object({
  name: z.string().min(2),
  color: z.string().optional(),
  active: z.boolean().default(true),
});

export type CustomerStatusFormData = z.infer<typeof customerStatusSchema>;
