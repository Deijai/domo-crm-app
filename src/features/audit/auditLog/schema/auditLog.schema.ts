import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const auditLogSchema = z.object({
  userId: idSchema.optional(),
  action: z.string().min(1),
  entityType: z.string().optional(),
  entityId: idSchema.optional(),
  oldValue: z.record(z.unknown()).optional(),
  newValue: z.record(z.unknown()).optional(),
  ipAddress: z.string().optional(),
  deviceId: z.string().optional(),
});

export type AuditLogFormData = z.infer<typeof auditLogSchema>;
