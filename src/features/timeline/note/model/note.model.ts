import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Note = BaseEntity & {
  entityType: string;
  entityId: string;
  content: string;
  createdBy: string;
};
