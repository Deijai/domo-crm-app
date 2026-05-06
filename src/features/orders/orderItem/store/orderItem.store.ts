import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { OrderItem } from '../model/orderItem.model';

export const useOrderItemStore = createEntityStore<OrderItem>();
