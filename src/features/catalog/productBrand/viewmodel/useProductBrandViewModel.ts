import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ProductBrand } from '../model/productBrand.model';
import { productBrandService } from '../service/productBrand.service';
import { useProductBrandStore } from '../store/productBrand.store';

export const useProductBrandViewModel = createEntityViewModel<ProductBrand>(
  productBrandService,
  useProductBrandStore
);
