import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { CustomerAddress } from '../model/customerAddress.model';
import { customerAddressService } from '../service/customerAddress.service';
import { useCustomerAddressStore } from '../store/customerAddress.store';

export const useCustomerAddressViewModel = createEntityViewModel<CustomerAddress>(
  customerAddressService,
  useCustomerAddressStore
);
