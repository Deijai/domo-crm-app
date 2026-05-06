import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Proposal = BaseEntity & {
  number: string;
  customerId: string;
  opportunityId?: string;
  sellerId: string;
  status?: 'draft' | 'sent' | 'viewed' | 'approved' | 'rejected' | 'expired' | 'canceled' | 'draft';
  issueDate: string;
  validUntil?: string;
  subtotal?: number;
  discountTotal?: number;
  taxTotal?: number;
  total?: number;
  paymentConditionId?: string;
  notes?: string;
};
