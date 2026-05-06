import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { VisitRoute } from '../model/visitRoute.model';

export const useVisitRouteStore = createEntityStore<VisitRoute>();
