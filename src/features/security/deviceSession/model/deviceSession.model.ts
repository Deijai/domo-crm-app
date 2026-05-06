import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type DeviceSession = BaseEntity & {
  userId: string;
  deviceId: string;
  platform?: string;
  appVersion?: string;
  pushToken?: string;
  lastSeenAt?: string;
  active?: boolean;
};
