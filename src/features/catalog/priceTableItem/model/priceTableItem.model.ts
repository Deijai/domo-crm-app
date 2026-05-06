import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type PriceTableItem = BaseEntity & {
  priceTableId: string;
  productId?: string;
  serviceId?: string;
  price: number;
  minQuantity?: number;
  maxDiscountPercent?: number;
};
