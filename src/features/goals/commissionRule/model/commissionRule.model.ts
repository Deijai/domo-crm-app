import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type CommissionRule = BaseEntity & {
  name: string;
  type: 'percentage' | 'fixed' | 'tiered';
  percentage?: number;
  fixedValue?: number;
  active?: boolean;
};
