import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { AccessLog } from '../model/accessLog.model';
import { accessLogService } from '../service/accessLog.service';
import { useAccessLogStore } from '../store/accessLog.store';

export const useAccessLogViewModel = createEntityViewModel<AccessLog>(
  accessLogService,
  useAccessLogStore
);
