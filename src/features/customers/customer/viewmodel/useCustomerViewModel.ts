import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Customer } from '../model/customer.model';
import { customerService } from '../service/customer.service';
import { useCustomerStore } from '../store/customer.store';

export const useCustomerViewModel = createEntityViewModel<Customer>(
  customerService,
  useCustomerStore
);
