import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type OfflineOperation = BaseEntity & {
  userId: string;
  deviceId: string;
  entityType: string;
  entityId: string;
  operation: 'create' | 'update' | 'delete';
  payload: Record<string, unknown>;
  status?: 'pending' | 'syncing' | 'synced' | 'failed' | 'conflict' | 'pending';
  errorMessage?: string;
  syncedAt?: string;
};
