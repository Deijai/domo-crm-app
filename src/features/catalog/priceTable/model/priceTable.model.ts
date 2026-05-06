import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type PriceTable = BaseEntity & {
  name: string;
  description?: string;
  validFrom?: string;
  validTo?: string;
  active?: boolean;
};
