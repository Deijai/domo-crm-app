import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const customerAddressSchema = z.object({
  customerId: idSchema,
  type: z.enum(['billing','shipping','commercial','other']),
  zipCode: z.string().optional(),
  street: z.string().optional(),
  number: z.string().optional(),
  complement: z.string().optional(),
  neighborhood: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().default('Brasil'),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  isPrimary: z.boolean().default(false),
});

export type CustomerAddressFormData = z.infer<typeof customerAddressSchema>;
