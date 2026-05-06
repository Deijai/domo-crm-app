import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Team = BaseEntity & {
  departmentId?: string;
  name: string;
  description?: string;
  managerId?: string;
  active?: boolean;
};
