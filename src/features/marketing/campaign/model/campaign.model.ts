import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Campaign = BaseEntity & {
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  budget?: number;
  status?: 'draft' | 'active' | 'paused' | 'finished' | 'canceled' | 'draft';
};
