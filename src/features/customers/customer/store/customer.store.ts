import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Customer } from '../model/customer.model';

export const useCustomerStore = createEntityStore<Customer>();
