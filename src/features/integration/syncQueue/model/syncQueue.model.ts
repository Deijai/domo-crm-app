import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type SyncQueue = BaseEntity & {
  entityType: string;
  entityId: string;
  operation: 'create' | 'update' | 'delete';
  payload: Record<string, unknown>;
  status?: 'pending' | 'processing' | 'synced' | 'failed' | 'conflict' | 'pending';
  attempts?: number;
  errorMessage?: string;
  processedAt?: string;
};
