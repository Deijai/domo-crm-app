import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { CustomerContact } from '../model/customerContact.model';
import { customerContactService } from '../service/customerContact.service';
import { useCustomerContactStore } from '../store/customerContact.store';

export const useCustomerContactViewModel = createEntityViewModel<CustomerContact>(
  customerContactService,
  useCustomerContactStore
);
