import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Role } from '../model/role.model';

export const useRoleStore = createEntityStore<Role>();
