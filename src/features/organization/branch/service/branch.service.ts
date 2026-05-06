import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Branch } from '../model/branch.model';

export class BranchService extends FirebaseCrudService<Branch> {
  constructor() {
    super('branches');
  }

  async validateRelations(data: CreateEntity<Branch> | Partial<Branch>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Branch>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Branch>, customId?: string): Promise<Branch> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const branchService = new BranchService();
