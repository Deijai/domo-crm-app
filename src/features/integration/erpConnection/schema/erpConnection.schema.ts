import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const erpConnectionSchema = z.object({
  integrationConfigId: idSchema.optional(),
  name: z.string().min(2),
  baseUrl: z.string().url(),
  authType: z.string().optional(),
  credentials: z.record(z.unknown()).optional(),
  active: z.boolean().default(true),
});

export type ErpConnectionFormData = z.infer<typeof erpConnectionSchema>;
