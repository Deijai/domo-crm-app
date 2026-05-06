import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { UserRole } from '../model/userRole.model';
import { userRoleService } from '../service/userRole.service';
import { useUserRoleStore } from '../store/userRole.store';

export const useUserRoleViewModel = createEntityViewModel<UserRole>(
  userRoleService,
  useUserRoleStore
);
