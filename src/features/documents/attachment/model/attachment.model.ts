import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Attachment = BaseEntity & {
  entityType: string;
  entityId: string;
  fileName: string;
  fileUrl: string;
  mimeType?: string;
  sizeBytes?: number;
  uploadedBy: string;
};
