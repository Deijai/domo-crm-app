import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ErpSyncLog } from '../model/erpSyncLog.model';

export const useErpSyncLogStore = createEntityStore<ErpSyncLog>();
