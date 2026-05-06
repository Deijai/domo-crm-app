import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type LeadStatus = BaseEntity & {
  name: string;
  orderIndex?: number;
  color?: string;
  isConverted?: boolean;
  isLost?: boolean;
  active?: boolean;
};
