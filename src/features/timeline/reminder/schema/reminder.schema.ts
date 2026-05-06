import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const reminderSchema = z.object({
  userId: idSchema,
  entityType: z.string().optional(),
  entityId: idSchema.optional(),
  title: z.string().min(2),
  remindAt: z.string(),
  sent: z.boolean().default(false),
  sentAt: z.string().optional(),
});

export type ReminderFormData = z.infer<typeof reminderSchema>;
