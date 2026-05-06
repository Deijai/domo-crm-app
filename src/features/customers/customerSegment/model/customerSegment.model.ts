import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type CustomerSegment = BaseEntity & {
  name: string;
  description?: string;
  active?: boolean;
};
