import { z } from 'zod';

export const idSchema = z.string().min(1, 'ID obrigatório');

export const baseEntitySchema = z.object({
  id: idSchema,
  tenantId: idSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});
