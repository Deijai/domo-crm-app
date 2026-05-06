import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const visitSchema = z.object({
  routeId: idSchema.optional(),
  customerId: idSchema,
  opportunityId: idSchema.optional(),
  sellerId: idSchema,
  scheduledAt: z.string().optional(),
  checkInAt: z.string().optional(),
  checkInLatitude: z.number().optional(),
  checkInLongitude: z.number().optional(),
  checkOutAt: z.string().optional(),
  checkOutLatitude: z.number().optional(),
  checkOutLongitude: z.number().optional(),
  result: z.enum(['not_started','completed','canceled','no_show']).default('not_started'),
  notes: z.string().optional(),
  nextAction: z.string().optional(),
  nextActionDate: z.string().optional(),
});

export type VisitFormData = z.infer<typeof visitSchema>;
