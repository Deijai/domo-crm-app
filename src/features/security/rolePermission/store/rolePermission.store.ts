import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { RolePermission } from '../model/rolePermission.model';

export const useRolePermissionStore = createEntityStore<RolePermission>();
