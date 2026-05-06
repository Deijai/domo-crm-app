import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type PaymentCondition = BaseEntity & {
  name: string;
  installments?: number;
  intervalDays?: number;
  active?: boolean;
};
