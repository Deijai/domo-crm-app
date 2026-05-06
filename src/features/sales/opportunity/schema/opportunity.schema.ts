import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const opportunitySchema = z.object({
  pipelineId: idSchema,
  stageId: idSchema,
  customerId: idSchema.optional(),
  leadId: idSchema.optional(),
  ownerId: idSchema,
  title: z.string().min(2),
  description: z.string().optional(),
  value: z.number().default(0),
  weightedValue: z.number().default(0),
  probability: z.number().min(0).max(100).default(0),
  expectedCloseDate: z.string().optional(),
  closedAt: z.string().optional(),
  status: z.enum(['open','won','lost','canceled']).default('open'),
  lostReasonId: idSchema.optional(),
  competitor: z.string().optional(),
  campaignId: idSchema.optional(),
  notes: z.string().optional(),
}).refine((data) => Boolean(data.customerId || data.leadId), { message: 'Informe cliente ou lead.', path: ['customerId'] });

export type OpportunityFormData = z.infer<typeof opportunitySchema>;
