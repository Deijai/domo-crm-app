import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Reminder = BaseEntity & {
  userId: string;
  entityType?: string;
  entityId?: string;
  title: string;
  remindAt: string;
  sent?: boolean;
  sentAt?: string;
};
