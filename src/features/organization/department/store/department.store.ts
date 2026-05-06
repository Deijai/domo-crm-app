import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Department } from '../model/department.model';

export const useDepartmentStore = createEntityStore<Department>();
