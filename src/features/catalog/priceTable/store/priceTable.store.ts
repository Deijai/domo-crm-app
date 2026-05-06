import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { PriceTable } from '../model/priceTable.model';

export const usePriceTableStore = createEntityStore<PriceTable>();
