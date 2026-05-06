import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type DocumentType = BaseEntity & {
  name: string;
  description?: string;
  active?: boolean;
};
