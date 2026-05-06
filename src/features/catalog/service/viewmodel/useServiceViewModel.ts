import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Service } from '../model/service.model';
import { serviceService } from '../service/service.service';
import { useServiceStore } from '../store/service.store';

export const useServiceViewModel = createEntityViewModel<Service>(
  serviceService,
  useServiceStore
);
