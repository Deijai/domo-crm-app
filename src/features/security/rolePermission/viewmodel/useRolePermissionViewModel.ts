import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { RolePermission } from '../model/rolePermission.model';
import { rolePermissionService } from '../service/rolePermission.service';
import { useRolePermissionStore } from '../store/rolePermission.store';

export const useRolePermissionViewModel = createEntityViewModel<RolePermission>(
  rolePermissionService,
  useRolePermissionStore
);
