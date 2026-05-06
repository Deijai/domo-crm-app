import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type FollowUp = BaseEntity & {
  activityId?: string;
  customerId?: string;
  leadId?: string;
  opportunityId?: string;
  ownerId: string;
  scheduledAt: string;
  notes?: string;
  completed?: boolean;
  completedAt?: string;
};
