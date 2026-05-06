import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { LeadStatus } from '../model/leadStatus.model';

export class LeadStatusService extends FirebaseCrudService<LeadStatus> {
  constructor() {
    super('leadStatuses');
  }

  async validateRelations(data: CreateEntity<LeadStatus> | Partial<LeadStatus>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<LeadStatus>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<LeadStatus>, customId?: string): Promise<LeadStatus> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const leadStatusService = new LeadStatusService();
