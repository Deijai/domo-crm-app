import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const companySchema = z.object({
  name: z.string().min(2),
  fantasyName: z.string().optional(),
  document: z.string().min(1),
  stateRegistration: z.string().optional(),
  municipalRegistration: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  active: z.boolean().default(true),
});

export type CompanyFormData = z.infer<typeof companySchema>;
