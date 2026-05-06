import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type AuditLog = BaseEntity & {
  userId?: string;
  action: string;
  entityType?: string;
  entityId?: string;
  oldValue?: Record<string, unknown>;
  newValue?: Record<string, unknown>;
  ipAddress?: string;
  deviceId?: string;
};
