import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { SalesGoal } from '../model/salesGoal.model';
import { salesGoalService } from '../service/salesGoal.service';
import { useSalesGoalStore } from '../store/salesGoal.store';

export const useSalesGoalViewModel = createEntityViewModel<SalesGoal>(
  salesGoalService,
  useSalesGoalStore
);
