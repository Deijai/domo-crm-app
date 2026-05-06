import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { LeadSource } from '../model/leadSource.model';

export class LeadSourceService extends FirebaseCrudService<LeadSource> {
  constructor() {
    super('leadSources');
  }

  async validateRelations(data: CreateEntity<LeadSource> | Partial<LeadSource>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<LeadSource>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<LeadSource>, customId?: string): Promise<LeadSource> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const leadSourceService = new LeadSourceService();
