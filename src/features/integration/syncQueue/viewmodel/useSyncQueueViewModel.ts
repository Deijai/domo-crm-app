import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { SyncQueue } from '../model/syncQueue.model';
import { syncQueueService } from '../service/syncQueue.service';
import { useSyncQueueStore } from '../store/syncQueue.store';

export const useSyncQueueViewModel = createEntityViewModel<SyncQueue>(
  syncQueueService,
  useSyncQueueStore
);
