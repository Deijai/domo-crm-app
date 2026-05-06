import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Product } from '../model/product.model';
import { productService } from '../service/product.service';
import { useProductStore } from '../store/product.store';

export const useProductViewModel = createEntityViewModel<Product>(
  productService,
  useProductStore
);
