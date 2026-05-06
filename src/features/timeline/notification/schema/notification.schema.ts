import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const notificationSchema = z.object({
  userId: idSchema,
  title: z.string().min(2),
  body: z.string().min(1),
  type: z.string().min(1),
  read: z.boolean().default(false),
  readAt: z.string().optional(),
  entityType: z.string().optional(),
  entityId: idSchema.optional(),
});

export type NotificationFormData = z.infer<typeof notificationSchema>;
