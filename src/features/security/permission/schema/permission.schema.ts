import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const permissionSchema = z.object({
  code: z.string().min(2),
  module: z.string().min(2),
  description: z.string().optional(),
});

export type PermissionFormData = z.infer<typeof permissionSchema>;
