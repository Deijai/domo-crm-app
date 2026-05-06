import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const leadSchema = z.object({
  name: z.string().min(2),
  companyName: z.string().optional(),
  document: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  sourceId: idSchema.optional(),
  statusId: idSchema,
  assignedTo: idSchema.optional(),
  campaignId: idSchema.optional(),
  score: z.number().int().default(0),
  interest: z.string().optional(),
  estimatedValue: z.number().default(0),
  convertedCustomerId: idSchema.optional(),
  convertedOpportunityId: idSchema.optional(),
  convertedAt: z.string().optional(),
  lostReason: z.string().optional(),
  notes: z.string().optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;
