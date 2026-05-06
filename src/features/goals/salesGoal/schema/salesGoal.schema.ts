import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const salesGoalSchema = z.object({
  userId: idSchema.optional(),
  teamId: idSchema.optional(),
  name: z.string().min(2),
  periodStart: z.string(),
  periodEnd: z.string(),
  targetValue: z.number().default(0),
  targetQuantity: z.number().int().default(0),
  active: z.boolean().default(true),
}).refine((data) => Boolean(data.userId || data.teamId), { message: 'Informe usuário ou equipe.', path: ['userId'] });

export type SalesGoalFormData = z.infer<typeof salesGoalSchema>;
