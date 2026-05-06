import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Reminder } from '../model/reminder.model';
import { reminderService } from '../service/reminder.service';
import { useReminderStore } from '../store/reminder.store';

export const useReminderViewModel = createEntityViewModel<Reminder>(
  reminderService,
  useReminderStore
);
