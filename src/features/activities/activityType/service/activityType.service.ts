import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ActivityType } from '../model/activityType.model';

export class ActivityTypeService extends FirebaseCrudService<ActivityType> {
  constructor() {
    super('activityTypes');
  }

  async validateRelations(data: CreateEntity<ActivityType> | Partial<ActivityType>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ActivityType>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ActivityType>, customId?: string): Promise<ActivityType> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const activityTypeService = new ActivityTypeService();
