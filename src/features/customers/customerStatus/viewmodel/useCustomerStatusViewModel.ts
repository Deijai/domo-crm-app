import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { CustomerStatus } from '../model/customerStatus.model';
import { customerStatusService } from '../service/customerStatus.service';
import { useCustomerStatusStore } from '../store/customerStatus.store';

export const useCustomerStatusViewModel = createEntityViewModel<CustomerStatus>(
  customerStatusService,
  useCustomerStatusStore
);
