import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { SalesGoalProgress } from '../model/salesGoalProgress.model';

export class SalesGoalProgressService extends FirebaseCrudService<SalesGoalProgress> {
  constructor() {
    super('salesGoalProgress');
  }

  async validateRelations(data: CreateEntity<SalesGoalProgress> | Partial<SalesGoalProgress>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<SalesGoalProgress>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<SalesGoalProgress>, customId?: string): Promise<SalesGoalProgress> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const salesGoalProgressService = new SalesGoalProgressService();
