import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Reminder } from '../model/reminder.model';

export class ReminderService extends FirebaseCrudService<Reminder> {
  constructor() {
    super('reminders');
  }

  async validateRelations(data: CreateEntity<Reminder> | Partial<Reminder>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Reminder>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Reminder>, customId?: string): Promise<Reminder> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const reminderService = new ReminderService();
