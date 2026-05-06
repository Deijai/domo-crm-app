import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Commission } from '../model/commission.model';
import { commissionService } from '../service/commission.service';
import { useCommissionStore } from '../store/commission.store';

export const useCommissionViewModel = createEntityViewModel<Commission>(
  commissionService,
  useCommissionStore
);
