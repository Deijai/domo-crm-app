import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ProductBrand } from '../model/productBrand.model';

export const useProductBrandStore = createEntityStore<ProductBrand>();
