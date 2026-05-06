import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Visit } from '../model/visit.model';
import { visitService } from '../service/visit.service';
import { useVisitStore } from '../store/visit.store';

export const useVisitViewModel = createEntityViewModel<Visit>(
  visitService,
  useVisitStore
);
