import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const teamSchema = z.object({
  departmentId: idSchema.optional(),
  name: z.string().min(2),
  description: z.string().optional(),
  managerId: idSchema.optional(),
  active: z.boolean().default(true),
});

export type TeamFormData = z.infer<typeof teamSchema>;
