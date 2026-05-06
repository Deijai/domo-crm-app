import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Document = BaseEntity & {
  documentTypeId?: string;
  entityType?: string;
  entityId?: string;
  title: string;
  fileUrl: string;
  mimeType?: string;
  sizeBytes?: number;
  createdBy: string;
};
