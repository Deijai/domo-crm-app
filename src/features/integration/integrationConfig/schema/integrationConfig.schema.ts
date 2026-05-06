import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const integrationConfigSchema = z.object({
  name: z.string().min(2),
  type: z.string().min(1),
  config: z.record(z.unknown()).default({}),
  active: z.boolean().default(true),
});

export type IntegrationConfigFormData = z.infer<typeof integrationConfigSchema>;
