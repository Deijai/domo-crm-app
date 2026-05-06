import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Branch = BaseEntity & {
  companyId: string;
  code: string;
  name: string;
  document?: string;
  city?: string;
  state?: string;
  active?: boolean;
};
