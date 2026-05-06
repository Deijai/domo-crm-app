import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const visitRouteSchema = z.object({
  sellerId: idSchema,
  name: z.string().min(2),
  routeDate: z.string(),
  status: z.enum(['planned','in_progress','completed','canceled']).default('planned'),
});

export type VisitRouteFormData = z.infer<typeof visitRouteSchema>;
