import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type Company = BaseEntity & {
  name: string;
  fantasyName?: string;
  document: string;
  stateRegistration?: string;
  municipalRegistration?: string;
  email?: string;
  phone?: string;
  active?: boolean;
};
