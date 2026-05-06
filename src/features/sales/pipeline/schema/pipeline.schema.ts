import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const pipelineSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  active: z.boolean().default(true),
});

export type PipelineFormData = z.infer<typeof pipelineSchema>;
