import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { UserRole } from '../model/userRole.model';

export const useUserRoleStore = createEntityStore<UserRole>();
