import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Activity } from '../model/activity.model';

export class ActivityService extends FirebaseCrudService<Activity> {
  constructor() {
    super('activities');
  }

  async validateRelations(data: CreateEntity<Activity> | Partial<Activity>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Activity>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Activity>, customId?: string): Promise<Activity> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const activityService = new ActivityService();
