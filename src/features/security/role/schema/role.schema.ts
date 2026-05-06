import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const roleSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  systemRole: z.boolean().default(false),
  active: z.boolean().default(true),
});

export type RoleFormData = z.infer<typeof roleSchema>;
