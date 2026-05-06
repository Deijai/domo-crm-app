import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Commission } from '../model/commission.model';

export const useCommissionStore = createEntityStore<Commission>();
