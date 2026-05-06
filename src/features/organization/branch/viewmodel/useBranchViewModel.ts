import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Branch } from '../model/branch.model';
import { branchService } from '../service/branch.service';
import { useBranchStore } from '../store/branch.store';

export const useBranchViewModel = createEntityViewModel<Branch>(
  branchService,
  useBranchStore
);
