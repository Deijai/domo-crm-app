import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Department } from '../model/department.model';
import { departmentService } from '../service/department.service';
import { useDepartmentStore } from '../store/department.store';

export const useDepartmentViewModel = createEntityViewModel<Department>(
  departmentService,
  useDepartmentStore
);
