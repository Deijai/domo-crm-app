import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const branchSchema = z.object({
  companyId: idSchema,
  code: z.string().min(1),
  name: z.string().min(2),
  document: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  active: z.boolean().default(true),
});

export type BranchFormData = z.infer<typeof branchSchema>;
