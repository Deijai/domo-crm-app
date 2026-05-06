import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { OrderItem } from '../model/orderItem.model';
import { orderItemService } from '../service/orderItem.service';
import { useOrderItemStore } from '../store/orderItem.store';

export const useOrderItemViewModel = createEntityViewModel<OrderItem>(
  orderItemService,
  useOrderItemStore
);
