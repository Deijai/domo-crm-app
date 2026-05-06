import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type IntegrationConfig = BaseEntity & {
  name: string;
  type: string;
  config?: Record<string, unknown>;
  active?: boolean;
};
