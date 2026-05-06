import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { CommissionRule } from '../model/commissionRule.model';

export const useCommissionRuleStore = createEntityStore<CommissionRule>();
