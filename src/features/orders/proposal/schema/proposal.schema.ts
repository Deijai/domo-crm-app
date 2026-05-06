import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const proposalSchema = z.object({
  number: z.string().min(1),
  customerId: idSchema,
  opportunityId: idSchema.optional(),
  sellerId: idSchema,
  status: z.enum(['draft','sent','viewed','approved','rejected','expired','canceled']).default('draft'),
  issueDate: z.string(),
  validUntil: z.string().optional(),
  subtotal: z.number().default(0),
  discountTotal: z.number().default(0),
  taxTotal: z.number().default(0),
  total: z.number().default(0),
  paymentConditionId: idSchema.optional(),
  notes: z.string().optional(),
});

export type ProposalFormData = z.infer<typeof proposalSchema>;
