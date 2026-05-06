import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const erpSyncLogSchema = z.object({
  erpConnectionId: idSchema.optional(),
  entityType: z.string().min(1),
  entityId: idSchema.optional(),
  direction: z.enum(['inbound','outbound']),
  status: z.enum(['success','error','ignored']),
  requestPayload: z.record(z.unknown()).optional(),
  responsePayload: z.record(z.unknown()).optional(),
  errorMessage: z.string().optional(),
});

export type ErpSyncLogFormData = z.infer<typeof erpSyncLogSchema>;
