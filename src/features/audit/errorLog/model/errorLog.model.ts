import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ErrorLog = BaseEntity & {
  userId?: string;
  source?: string;
  message: string;
  stackTrace?: string;
  metadata?: Record<string, unknown>;
};
