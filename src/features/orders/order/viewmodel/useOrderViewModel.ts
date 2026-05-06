import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Order } from '../model/order.model';
import { orderService } from '../service/order.service';
import { useOrderStore } from '../store/order.store';

export const useOrderViewModel = createEntityViewModel<Order>(
  orderService,
  useOrderStore
);
