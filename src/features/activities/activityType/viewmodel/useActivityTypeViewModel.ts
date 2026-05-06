import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ActivityType } from '../model/activityType.model';
import { activityTypeService } from '../service/activityType.service';
import { useActivityTypeStore } from '../store/activityType.store';

export const useActivityTypeViewModel = createEntityViewModel<ActivityType>(
  activityTypeService,
  useActivityTypeStore
);
