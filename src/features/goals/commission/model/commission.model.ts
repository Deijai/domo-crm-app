import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Commission = BaseEntity & {
  userId: string;
  orderId?: string;
  commissionRuleId?: string;
  baseValue?: number;
  commissionValue?: number;
  status?: 'pending' | 'approved' | 'paid' | 'canceled' | 'pending';
  calculatedAt?: string;
  paidAt?: string;
};
