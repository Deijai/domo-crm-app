import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type OpportunityLostReason = BaseEntity & {
  name: string;
  active?: boolean;
};
