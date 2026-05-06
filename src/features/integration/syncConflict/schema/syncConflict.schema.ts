import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const syncConflictSchema = z.object({
  syncQueueId: idSchema.optional(),
  entityType: z.string().min(1),
  entityId: idSchema,
  localPayload: z.record(z.unknown()),
  remotePayload: z.record(z.unknown()),
  resolution: z.enum(['local','remote','manual','pending']).default('pending'),
  resolvedBy: idSchema.optional(),
  resolvedAt: z.string().optional(),
});

export type SyncConflictFormData = z.infer<typeof syncConflictSchema>;
