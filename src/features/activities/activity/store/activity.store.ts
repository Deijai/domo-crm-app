import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Activity } from '../model/activity.model';

export const useActivityStore = createEntityStore<Activity>();
