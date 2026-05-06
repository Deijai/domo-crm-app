import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { PaymentMethod } from '../model/paymentMethod.model';

export class PaymentMethodService extends FirebaseCrudService<PaymentMethod> {
  constructor() {
    super('paymentMethods');
  }

  async validateRelations(data: CreateEntity<PaymentMethod> | Partial<PaymentMethod>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<PaymentMethod>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<PaymentMethod>, customId?: string): Promise<PaymentMethod> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const paymentMethodService = new PaymentMethodService();
