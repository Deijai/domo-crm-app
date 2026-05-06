import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { OfflineOperation } from '../model/offlineOperation.model';

export const useOfflineOperationStore = createEntityStore<OfflineOperation>();
