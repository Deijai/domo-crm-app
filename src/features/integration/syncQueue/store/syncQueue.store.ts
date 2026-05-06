import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { SyncQueue } from '../model/syncQueue.model';

export const useSyncQueueStore = createEntityStore<SyncQueue>();
