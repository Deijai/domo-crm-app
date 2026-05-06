import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { OfflineOperation } from '../model/offlineOperation.model';
import { offlineOperationService } from '../service/offlineOperation.service';
import { useOfflineOperationStore } from '../store/offlineOperation.store';

export const useOfflineOperationViewModel = createEntityViewModel<OfflineOperation>(
  offlineOperationService,
  useOfflineOperationStore
);
