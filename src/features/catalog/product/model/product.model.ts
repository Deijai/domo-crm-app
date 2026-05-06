import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Product = BaseEntity & {
  code: string;
  name: string;
  description?: string;
  categoryId?: string;
  brandId?: string;
  unit: string;
  barcode?: string;
  costPrice?: number;
  salePrice?: number;
  stockQuantity?: number;
  active?: boolean;
};
