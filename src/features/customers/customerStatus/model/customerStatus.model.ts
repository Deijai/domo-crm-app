import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type CustomerStatus = BaseEntity & {
  name: string;
  color?: string;
  active?: boolean;
};
