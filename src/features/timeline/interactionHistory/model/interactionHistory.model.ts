import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type InteractionHistory = BaseEntity & {
  entityType: string;
  entityId: string;
  type: string;
  title: string;
  description?: string;
  createdBy: string;
};
