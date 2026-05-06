import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type LeadSource = BaseEntity & {
  name: string;
  active?: boolean;
};
