import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { SyncConflict } from '../model/syncConflict.model';
import { syncConflictService } from '../service/syncConflict.service';
import { useSyncConflictStore } from '../store/syncConflict.store';

export const useSyncConflictViewModel = createEntityViewModel<SyncConflict>(
  syncConflictService,
  useSyncConflictStore
);
