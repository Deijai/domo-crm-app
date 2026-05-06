import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Proposal } from '../model/proposal.model';

export class ProposalService extends FirebaseCrudService<Proposal> {
  constructor() {
    super('proposals');
  }

  async validateRelations(data: CreateEntity<Proposal> | Partial<Proposal>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Proposal>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Proposal>, customId?: string): Promise<Proposal> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const proposalService = new ProposalService();
