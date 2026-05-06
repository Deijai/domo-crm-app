import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Activity } from '../model/activity.model';
import { activityService } from '../service/activity.service';
import { useActivityStore } from '../store/activity.store';

export const useActivityViewModel = createEntityViewModel<Activity>(
  activityService,
  useActivityStore
);
