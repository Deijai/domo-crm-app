import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type AccessLog = BaseEntity & {
  userId?: string;
  event: string;
  ipAddress?: string;
  deviceId?: string;
  userAgent?: string;
};
