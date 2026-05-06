import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Opportunity } from '../model/opportunity.model';

export class OpportunityService extends FirebaseCrudService<Opportunity> {
  constructor() {
    super('opportunities');
  }

  async validateRelations(data: CreateEntity<Opportunity> | Partial<Opportunity>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Opportunity>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Opportunity>, customId?: string): Promise<Opportunity> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const opportunityService = new OpportunityService();
