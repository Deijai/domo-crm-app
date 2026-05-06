import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ChangeLog = BaseEntity & {
  entityType: string;
  entityId: string;
  fieldName?: string;
  oldValue?: string;
  newValue?: string;
  changedBy?: string;
};
