import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const rolePermissionSchema = z.object({
  roleId: idSchema,
  permissionId: idSchema,
});

export type RolePermissionFormData = z.infer<typeof rolePermissionSchema>;
