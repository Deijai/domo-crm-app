import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Notification } from '../model/notification.model';

export class NotificationService extends FirebaseCrudService<Notification> {
  constructor() {
    super('notifications');
  }

  async validateRelations(data: CreateEntity<Notification> | Partial<Notification>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Notification>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Notification>, customId?: string): Promise<Notification> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const notificationService = new NotificationService();
