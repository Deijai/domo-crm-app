import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ErpSyncLog } from '../model/erpSyncLog.model';
import { erpSyncLogService } from '../service/erpSyncLog.service';
import { useErpSyncLogStore } from '../store/erpSyncLog.store';

export const useErpSyncLogViewModel = createEntityViewModel<ErpSyncLog>(
  erpSyncLogService,
  useErpSyncLogStore
);
