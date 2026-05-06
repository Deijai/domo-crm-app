import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Tenant = BaseEntity & {
  name: string;
  document?: string;
  active?: boolean;
};
