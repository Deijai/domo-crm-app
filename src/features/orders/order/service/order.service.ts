import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Order } from '../model/order.model';

export class OrderService extends FirebaseCrudService<Order> {
  constructor() {
    super('orders');
  }

  async validateRelations(data: CreateEntity<Order> | Partial<Order>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Order>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Order>, customId?: string): Promise<Order> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const orderService = new OrderService();
