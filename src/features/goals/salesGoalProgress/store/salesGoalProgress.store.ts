import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { SalesGoalProgress } from '../model/salesGoalProgress.model';

export const useSalesGoalProgressStore = createEntityStore<SalesGoalProgress>();
