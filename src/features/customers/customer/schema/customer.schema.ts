import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const customerSchema = z.object({
  companyId: idSchema.optional(),
  branchId: idSchema.optional(),
  code: z.string().optional(),
  name: z.string().min(2),
  fantasyName: z.string().optional(),
  type: z.enum(['person','company']),
  document: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  website: z.string().optional(),
  segmentId: idSchema.optional(),
  statusId: idSchema.optional(),
  source: z.string().optional(),
  creditLimit: z.number().default(0),
  availableCredit: z.number().default(0),
  paymentConditionId: idSchema.optional(),
  priceTableId: idSchema.optional(),
  ownerId: idSchema,
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  notes: z.string().optional(),
  active: z.boolean().default(true),
});

export type CustomerFormData = z.infer<typeof customerSchema>;
