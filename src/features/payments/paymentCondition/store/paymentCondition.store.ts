import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { PaymentCondition } from '../model/paymentCondition.model';

export const usePaymentConditionStore = createEntityStore<PaymentCondition>();
