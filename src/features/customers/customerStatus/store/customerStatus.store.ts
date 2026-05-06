import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { CustomerStatus } from '../model/customerStatus.model';

export const useCustomerStatusStore = createEntityStore<CustomerStatus>();
