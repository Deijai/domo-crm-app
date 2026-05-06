import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ProposalItem = BaseEntity & {
  proposalId: string;
  productId?: string;
  serviceId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discountPercent?: number;
  discountValue?: number;
  taxValue?: number;
  total?: number;
};
