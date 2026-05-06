import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Role = BaseEntity & {
  name: string;
  description?: string;
  systemRole?: boolean;
  active?: boolean;
};
