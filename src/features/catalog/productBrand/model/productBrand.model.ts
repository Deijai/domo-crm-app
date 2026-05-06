import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ProductBrand = BaseEntity & {
  name: string;
  active?: boolean;
};
