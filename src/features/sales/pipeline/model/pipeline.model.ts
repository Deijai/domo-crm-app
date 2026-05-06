import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Pipeline = BaseEntity & {
  name: string;
  description?: string;
  active?: boolean;
};
