import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Branch } from '../model/branch.model';

export const useBranchStore = createEntityStore<Branch>();
