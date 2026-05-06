import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { PriceTableItem } from '../model/priceTableItem.model';

export const usePriceTableItemStore = createEntityStore<PriceTableItem>();
