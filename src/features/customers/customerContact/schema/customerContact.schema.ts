import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const customerContactSchema = z.object({
  customerId: idSchema,
  name: z.string().min(2),
  position: z.string().optional(),
  department: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  mobile: z.string().optional(),
  whatsapp: z.string().optional(),
  birthday: z.string().optional(),
  isPrimary: z.boolean().default(false),
  active: z.boolean().default(true),
});

export type CustomerContactFormData = z.infer<typeof customerContactSchema>;
