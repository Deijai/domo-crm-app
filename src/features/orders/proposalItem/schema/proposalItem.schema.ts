import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const proposalItemSchema = z.object({
  proposalId: idSchema,
  productId: idSchema.optional(),
  serviceId: idSchema.optional(),
  description: z.string().min(1),
  quantity: z.number().positive(),
  unitPrice: z.number().min(0),
  discountPercent: z.number().default(0),
  discountValue: z.number().default(0),
  taxValue: z.number().default(0),
  total: z.number().default(0),
}).refine((data) => Boolean(data.productId || data.serviceId), { message: 'Informe produto ou serviço.', path: ['productId'] });

export type ProposalItemFormData = z.infer<typeof proposalItemSchema>;
