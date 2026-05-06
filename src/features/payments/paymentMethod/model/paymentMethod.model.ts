import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type PaymentMethod = BaseEntity & {
  name: string;
  type: string;
  active?: boolean;
};
