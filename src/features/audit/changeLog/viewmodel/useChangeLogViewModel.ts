import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ChangeLog } from '../model/changeLog.model';
import { changeLogService } from '../service/changeLog.service';
import { useChangeLogStore } from '../store/changeLog.store';

export const useChangeLogViewModel = createEntityViewModel<ChangeLog>(
  changeLogService,
  useChangeLogStore
);
