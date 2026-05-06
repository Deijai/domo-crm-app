import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ProposalItem } from '../model/proposalItem.model';

export class ProposalItemService extends FirebaseCrudService<ProposalItem> {
  constructor() {
    super('proposalItems');
  }

  async validateRelations(data: CreateEntity<ProposalItem> | Partial<ProposalItem>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ProposalItem>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ProposalItem>, customId?: string): Promise<ProposalItem> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const proposalItemService = new ProposalItemService();
