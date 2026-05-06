import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ProductCategory } from '../model/productCategory.model';
import { productCategoryService } from '../service/productCategory.service';
import { useProductCategoryStore } from '../store/productCategory.store';

export const useProductCategoryViewModel = createEntityViewModel<ProductCategory>(
  productCategoryService,
  useProductCategoryStore
);
