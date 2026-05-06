// src/features/customers/model/customer.schema.ts

import { z } from 'zod';

export const customerSchema = z.object({
  name: z.string().min(2, 'Informe o nome do cliente'),

  fantasyName: z.string().optional(),

  type: z.enum(['person', 'company'], {
    message: 'Informe o tipo do cliente',
  }),

  document: z.string().optional(),

  email: z
    .string()
    .email('E-mail inválido')
    .optional()
    .or(z.literal('')),

  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  website: z.string().optional(),

  segmentId: z.string().optional(),
  statusId: z.string().optional(),

  creditLimit: z.string().optional(),
  notes: z.string().optional(),

  active: z.boolean(),
});

export type CustomerFormData = z.infer<typeof customerSchema>;