import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Product } from '../model/product.model';

export const useProductStore = createEntityStore<Product>();
