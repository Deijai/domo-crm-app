import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Service = BaseEntity & {
  code: string;
  name: string;
  description?: string;
  salePrice?: number;
  active?: boolean;
};
