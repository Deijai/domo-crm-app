import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type CustomerContact = BaseEntity & {
  customerId: string;
  name: string;
  position?: string;
  department?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  whatsapp?: string;
  birthday?: string;
  isPrimary?: boolean;
  active?: boolean;
};
