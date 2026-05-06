import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type CustomerAddress = BaseEntity & {
  customerId: string;
  type: 'billing' | 'shipping' | 'commercial' | 'other';
  zipCode?: string;
  street?: string;
  number?: string;
  complement?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  isPrimary?: boolean;
};
