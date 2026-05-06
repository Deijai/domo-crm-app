import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const activityTypeSchema = z.object({
  name: z.string().min(2),
  icon: z.string().optional(),
  color: z.string().optional(),
  active: z.boolean().default(true),
});

export type ActivityTypeFormData = z.infer<typeof activityTypeSchema>;
