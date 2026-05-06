import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Permission } from '../model/permission.model';
import { permissionService } from '../service/permission.service';
import { usePermissionStore } from '../store/permission.store';

export const usePermissionViewModel = createEntityViewModel<Permission>(
  permissionService,
  usePermissionStore
);
