import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Permission } from '../model/permission.model';

export const usePermissionStore = createEntityStore<Permission>();
