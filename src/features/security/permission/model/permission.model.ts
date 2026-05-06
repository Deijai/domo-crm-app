import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Permission = BaseEntity & {
  code: string;
  module: string;
  description?: string;
};
