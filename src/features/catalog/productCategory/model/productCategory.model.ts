import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ProductCategory = BaseEntity & {
  name: string;
  parentId?: string;
  active?: boolean;
};
