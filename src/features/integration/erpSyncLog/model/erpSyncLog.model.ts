import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ErpSyncLog = BaseEntity & {
  erpConnectionId?: string;
  entityType: string;
  entityId?: string;
  direction: 'inbound' | 'outbound';
  status: 'success' | 'error' | 'ignored';
  requestPayload?: Record<string, unknown>;
  responsePayload?: Record<string, unknown>;
  errorMessage?: string;
};
