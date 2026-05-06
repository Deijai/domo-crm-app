import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { PaymentCondition } from '../model/paymentCondition.model';

export class PaymentConditionService extends FirebaseCrudService<PaymentCondition> {
  constructor() {
    super('paymentConditions');
  }

  async validateRelations(data: CreateEntity<PaymentCondition> | Partial<PaymentCondition>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<PaymentCondition>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<PaymentCondition>, customId?: string): Promise<PaymentCondition> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const paymentConditionService = new PaymentConditionService();
