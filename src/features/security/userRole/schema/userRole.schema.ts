import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const userRoleSchema = z.object({
  userId: idSchema,
  roleId: idSchema,
});

export type UserRoleFormData = z.infer<typeof userRoleSchema>;
