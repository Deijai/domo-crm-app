import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { CustomerAddress } from '../model/customerAddress.model';

export const useCustomerAddressStore = createEntityStore<CustomerAddress>();
