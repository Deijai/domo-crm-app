import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const leadSourceSchema = z.object({
  name: z.string().min(2),
  active: z.boolean().default(true),
});

export type LeadSourceFormData = z.infer<typeof leadSourceSchema>;
