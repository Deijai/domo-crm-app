import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Visit } from '../model/visit.model';

export const useVisitStore = createEntityStore<Visit>();
