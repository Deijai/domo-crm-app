import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type VisitRoute = BaseEntity & {
  sellerId: string;
  name: string;
  routeDate: string;
  status?: 'planned' | 'in_progress' | 'completed' | 'canceled' | 'planned';
};
