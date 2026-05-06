import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ProductCategory } from '../model/productCategory.model';

export const useProductCategoryStore = createEntityStore<ProductCategory>();
