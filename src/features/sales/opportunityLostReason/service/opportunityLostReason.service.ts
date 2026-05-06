import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { OpportunityLostReason } from '../model/opportunityLostReason.model';

export class OpportunityLostReasonService extends FirebaseCrudService<OpportunityLostReason> {
  constructor() {
    super('opportunityLostReasons');
  }

  async validateRelations(data: CreateEntity<OpportunityLostReason> | Partial<OpportunityLostReason>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<OpportunityLostReason>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<OpportunityLostReason>, customId?: string): Promise<OpportunityLostReason> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const opportunityLostReasonService = new OpportunityLostReasonService();
