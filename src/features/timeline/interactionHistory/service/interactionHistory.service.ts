import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { InteractionHistory } from '../model/interactionHistory.model';

export class InteractionHistoryService extends FirebaseCrudService<InteractionHistory> {
  constructor() {
    super('interactionHistories');
  }

  async validateRelations(data: CreateEntity<InteractionHistory> | Partial<InteractionHistory>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<InteractionHistory>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<InteractionHistory>, customId?: string): Promise<InteractionHistory> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const interactionHistoryService = new InteractionHistoryService();
