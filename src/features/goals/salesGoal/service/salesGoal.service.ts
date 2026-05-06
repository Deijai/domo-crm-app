import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { SalesGoal } from '../model/salesGoal.model';

export class SalesGoalService extends FirebaseCrudService<SalesGoal> {
  constructor() {
    super('salesGoals');
  }

  async validateRelations(data: CreateEntity<SalesGoal> | Partial<SalesGoal>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<SalesGoal>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<SalesGoal>, customId?: string): Promise<SalesGoal> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const salesGoalService = new SalesGoalService();
