import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Commission } from '../model/commission.model';

export class CommissionService extends FirebaseCrudService<Commission> {
  constructor() {
    super('commissions');
  }

  async validateRelations(data: CreateEntity<Commission> | Partial<Commission>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Commission>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Commission>, customId?: string): Promise<Commission> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const commissionService = new CommissionService();
