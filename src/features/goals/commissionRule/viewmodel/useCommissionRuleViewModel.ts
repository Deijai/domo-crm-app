import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { CommissionRule } from '../model/commissionRule.model';
import { commissionRuleService } from '../service/commissionRule.service';
import { useCommissionRuleStore } from '../store/commissionRule.store';

export const useCommissionRuleViewModel = createEntityViewModel<CommissionRule>(
  commissionRuleService,
  useCommissionRuleStore
);
