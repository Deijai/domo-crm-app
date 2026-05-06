import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const syncQueueSchema = z.object({
  entityType: z.string().min(1),
  entityId: idSchema,
  operation: z.enum(['create','update','delete']),
  payload: z.record(z.unknown()),
  status: z.enum(['pending','processing','synced','failed','conflict']).default('pending'),
  attempts: z.number().int().default(0),
  errorMessage: z.string().optional(),
  processedAt: z.string().optional(),
});

export type SyncQueueFormData = z.infer<typeof syncQueueSchema>;
