import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type SyncConflict = BaseEntity & {
  syncQueueId?: string;
  entityType: string;
  entityId: string;
  localPayload: Record<string, unknown>;
  remotePayload: Record<string, unknown>;
  resolution?: 'local' | 'remote' | 'manual' | 'pending' | 'pending';
  resolvedBy?: string;
  resolvedAt?: string;
};
