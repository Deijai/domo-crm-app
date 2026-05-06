import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type SalesGoal = BaseEntity & {
  userId?: string;
  teamId?: string;
  name: string;
  periodStart: string;
  periodEnd: string;
  targetValue?: number;
  targetQuantity?: number;
  active?: boolean;
};
