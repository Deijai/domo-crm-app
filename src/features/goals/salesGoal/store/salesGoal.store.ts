import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { SalesGoal } from '../model/salesGoal.model';

export const useSalesGoalStore = createEntityStore<SalesGoal>();
