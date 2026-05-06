import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type UserRole = BaseEntity & {
  userId: string;
  roleId: string;
};
