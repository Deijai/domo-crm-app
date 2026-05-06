import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { PaymentMethod } from '../model/paymentMethod.model';

export const usePaymentMethodStore = createEntityStore<PaymentMethod>();
