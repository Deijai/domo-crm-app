import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const pipelineStageSchema = z.object({
  pipelineId: idSchema,
  name: z.string().min(2),
  orderIndex: z.number().int(),
  probability: z.number().min(0).max(100).default(0),
  color: z.string().optional(),
  isWonStage: z.boolean().default(false),
  isLostStage: z.boolean().default(false),
  active: z.boolean().default(true),
});

export type PipelineStageFormData = z.infer<typeof pipelineStageSchema>;
