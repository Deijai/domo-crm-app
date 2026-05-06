import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Notification } from '../model/notification.model';

export const useNotificationStore = createEntityStore<Notification>();
