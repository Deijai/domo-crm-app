import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type RolePermission = BaseEntity & {
  roleId: string;
  permissionId: string;
};
