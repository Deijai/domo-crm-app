import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type SalesGoalProgress = BaseEntity & {
  salesGoalId: string;
  currentValue?: number;
  currentQuantity?: number;
  progressPercent?: number;
  calculatedAt?: string;
};
