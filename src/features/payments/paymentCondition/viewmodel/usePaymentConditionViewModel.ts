import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { PaymentCondition } from '../model/paymentCondition.model';
import { paymentConditionService } from '../service/paymentCondition.service';
import { usePaymentConditionStore } from '../store/paymentCondition.store';

export const usePaymentConditionViewModel = createEntityViewModel<PaymentCondition>(
  paymentConditionService,
  usePaymentConditionStore
);
