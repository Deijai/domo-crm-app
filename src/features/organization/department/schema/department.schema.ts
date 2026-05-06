import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const departmentSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  active: z.boolean().default(true),
});

export type DepartmentFormData = z.infer<typeof departmentSchema>;
