import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ActivityType } from '../model/activityType.model';

export const useActivityTypeStore = createEntityStore<ActivityType>();
