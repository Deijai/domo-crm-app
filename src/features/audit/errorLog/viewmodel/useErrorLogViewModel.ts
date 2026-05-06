import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ErrorLog } from '../model/errorLog.model';
import { errorLogService } from '../service/errorLog.service';
import { useErrorLogStore } from '../store/errorLog.store';

export const useErrorLogViewModel = createEntityViewModel<ErrorLog>(
  errorLogService,
  useErrorLogStore
);
