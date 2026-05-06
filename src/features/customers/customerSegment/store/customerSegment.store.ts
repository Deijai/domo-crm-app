import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { CustomerSegment } from '../model/customerSegment.model';

export const useCustomerSegmentStore = createEntityStore<CustomerSegment>();
