import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type ErpConnection = BaseEntity & {
  integrationConfigId?: string;
  name: string;
  baseUrl: string;
  authType?: string;
  credentials?: Record<string, unknown>;
  active?: boolean;
};
