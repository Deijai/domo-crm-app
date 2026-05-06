import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { VisitRoute } from '../model/visitRoute.model';
import { visitRouteService } from '../service/visitRoute.service';
import { useVisitRouteStore } from '../store/visitRoute.store';

export const useVisitRouteViewModel = createEntityViewModel<VisitRoute>(
  visitRouteService,
  useVisitRouteStore
);
