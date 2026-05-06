import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Signature = BaseEntity & {
  documentId: string;
  signerName: string;
  signerEmail?: string;
  signerDocument?: string;
  status?: 'pending' | 'signed' | 'rejected' | 'expired' | 'pending';
  signedAt?: string;
  ipAddress?: string;
};
