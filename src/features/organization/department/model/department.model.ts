import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Department = BaseEntity & {
  name: string;
  description?: string;
  active?: boolean;
};
