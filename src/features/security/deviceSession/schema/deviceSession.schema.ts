import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const deviceSessionSchema = z.object({
  userId: idSchema,
  deviceId: z.string().min(1),
  platform: z.string().optional(),
  appVersion: z.string().optional(),
  pushToken: z.string().optional(),
  lastSeenAt: z.string().optional(),
  active: z.boolean().default(true),
});

export type DeviceSessionFormData = z.infer<typeof deviceSessionSchema>;
