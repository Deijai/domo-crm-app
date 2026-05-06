import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { CommissionRule } from '../model/commissionRule.model';

export class CommissionRuleService extends FirebaseCrudService<CommissionRule> {
  constructor() {
    super('commissionRules');
  }

  async validateRelations(data: CreateEntity<CommissionRule> | Partial<CommissionRule>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<CommissionRule>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<CommissionRule>, customId?: string): Promise<CommissionRule> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const commissionRuleService = new CommissionRuleService();
