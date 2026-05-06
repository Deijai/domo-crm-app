import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { PaymentMethod } from '../model/paymentMethod.model';
import { paymentMethodService } from '../service/paymentMethod.service';
import { usePaymentMethodStore } from '../store/paymentMethod.store';

export const usePaymentMethodViewModel = createEntityViewModel<PaymentMethod>(
  paymentMethodService,
  usePaymentMethodStore
);
