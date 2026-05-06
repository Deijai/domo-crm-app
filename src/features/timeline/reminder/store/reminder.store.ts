import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Reminder } from '../model/reminder.model';

export const useReminderStore = createEntityStore<Reminder>();
