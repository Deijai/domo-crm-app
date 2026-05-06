import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Role } from '../model/role.model';
import { roleService } from '../service/role.service';
import { useRoleStore } from '../store/role.store';

export const useRoleViewModel = createEntityViewModel<Role>(
  roleService,
  useRoleStore
);
