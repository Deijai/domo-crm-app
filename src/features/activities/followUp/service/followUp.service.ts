import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { FollowUp } from '../model/followUp.model';

export class FollowUpService extends FirebaseCrudService<FollowUp> {
  constructor() {
    super('followUps');
  }

  async validateRelations(data: CreateEntity<FollowUp> | Partial<FollowUp>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<FollowUp>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<FollowUp>, customId?: string): Promise<FollowUp> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const followUpService = new FollowUpService();
