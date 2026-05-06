import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Visit = BaseEntity & {
  routeId?: string;
  customerId: string;
  opportunityId?: string;
  sellerId: string;
  scheduledAt?: string;
  checkInAt?: string;
  checkInLatitude?: number;
  checkInLongitude?: number;
  checkOutAt?: string;
  checkOutLatitude?: number;
  checkOutLongitude?: number;
  result?: 'not_started' | 'completed' | 'canceled' | 'no_show' | 'not_started';
  notes?: string;
  nextAction?: string;
  nextActionDate?: string;
};
