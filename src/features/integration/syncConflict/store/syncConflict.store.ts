import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { SyncConflict } from '../model/syncConflict.model';

export const useSyncConflictStore = createEntityStore<SyncConflict>();
