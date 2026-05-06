import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const accessLogSchema = z.object({
  userId: idSchema.optional(),
  event: z.string().min(1),
  ipAddress: z.string().optional(),
  deviceId: z.string().optional(),
  userAgent: z.string().optional(),
});

export type AccessLogFormData = z.infer<typeof accessLogSchema>;
