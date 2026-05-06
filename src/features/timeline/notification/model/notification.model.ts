import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Notification = BaseEntity & {
  userId: string;
  title: string;
  body: string;
  type: string;
  read?: boolean;
  readAt?: string;
  entityType?: string;
  entityId?: string;
};
