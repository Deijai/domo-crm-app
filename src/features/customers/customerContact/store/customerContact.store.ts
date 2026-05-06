import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { CustomerContact } from '../model/customerContact.model';

export const useCustomerContactStore = createEntityStore<CustomerContact>();
