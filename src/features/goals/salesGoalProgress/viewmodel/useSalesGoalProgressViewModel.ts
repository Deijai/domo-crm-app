import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { SalesGoalProgress } from '../model/salesGoalProgress.model';
import { salesGoalProgressService } from '../service/salesGoalProgress.service';
import { useSalesGoalProgressStore } from '../store/salesGoalProgress.store';

export const useSalesGoalProgressViewModel = createEntityViewModel<SalesGoalProgress>(
  salesGoalProgressService,
  useSalesGoalProgressStore
);
