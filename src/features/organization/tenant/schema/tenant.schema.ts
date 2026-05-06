import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const tenantSchema = z.object({
  name: z.string().min(2),
  document: z.string().optional(),
  active: z.boolean().default(true),
});

export type TenantFormData = z.infer<typeof tenantSchema>;
