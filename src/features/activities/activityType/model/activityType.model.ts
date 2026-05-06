import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ActivityType = BaseEntity & {
  name: string;
  icon?: string;
  color?: string;
  active?: boolean;
};
