import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Notification } from '../model/notification.model';
import { notificationService } from '../service/notification.service';
import { useNotificationStore } from '../store/notification.store';

export const useNotificationViewModel = createEntityViewModel<Notification>(
  notificationService,
  useNotificationStore
);
