import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Order } from '../model/order.model';

export const useOrderStore = createEntityStore<Order>();
