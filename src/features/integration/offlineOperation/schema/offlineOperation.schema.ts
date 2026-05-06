import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const offlineOperationSchema = z.object({
  userId: idSchema,
  deviceId: z.string().min(1),
  entityType: z.string().min(1),
  entityId: idSchema,
  operation: z.enum(['create','update','delete']),
  payload: z.record(z.unknown()),
  status: z.enum(['pending','syncing','synced','failed','conflict']).default('pending'),
  errorMessage: z.string().optional(),
  syncedAt: z.string().optional(),
});

export type OfflineOperationFormData = z.infer<typeof offlineOperationSchema>;
