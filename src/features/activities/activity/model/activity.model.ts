import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Activity = BaseEntity & {
  typeId: string;
  title: string;
  description?: string;
  customerId?: string;
  leadId?: string;
  opportunityId?: string;
  proposalId?: string;
  orderId?: string;
  ownerId: string;
  startAt?: string;
  dueAt?: string;
  completedAt?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent' | 'medium';
  status?: 'pending' | 'in_progress' | 'completed' | 'canceled' | 'overdue' | 'pending';
};
