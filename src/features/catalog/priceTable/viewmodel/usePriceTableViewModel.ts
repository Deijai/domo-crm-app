import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { PriceTable } from '../model/priceTable.model';
import { priceTableService } from '../service/priceTable.service';
import { usePriceTableStore } from '../store/priceTable.store';

export const usePriceTableViewModel = createEntityViewModel<PriceTable>(
  priceTableService,
  usePriceTableStore
);
