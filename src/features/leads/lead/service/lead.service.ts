import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Lead } from '../model/lead.model';

export class LeadService extends FirebaseCrudService<Lead> {
  constructor() {
    super('leads');
  }

  async validateRelations(data: CreateEntity<Lead> | Partial<Lead>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Lead>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Lead>, customId?: string): Promise<Lead> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const leadService = new LeadService();
