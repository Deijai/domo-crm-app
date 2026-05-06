import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { CustomerSegment } from '../model/customerSegment.model';
import { customerSegmentService } from '../service/customerSegment.service';
import { useCustomerSegmentStore } from '../store/customerSegment.store';

export const useCustomerSegmentViewModel = createEntityViewModel<CustomerSegment>(
  customerSegmentService,
  useCustomerSegmentStore
);
