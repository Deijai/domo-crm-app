import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { PriceTableItem } from '../model/priceTableItem.model';
import { priceTableItemService } from '../service/priceTableItem.service';
import { usePriceTableItemStore } from '../store/priceTableItem.store';

export const usePriceTableItemViewModel = createEntityViewModel<PriceTableItem>(
  priceTableItemService,
  usePriceTableItemStore
);
