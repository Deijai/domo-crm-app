import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { OrderItem } from '../model/orderItem.model';

export class OrderItemService extends FirebaseCrudService<OrderItem> {
  constructor() {
    super('orderItems');
  }

  async validateRelations(data: CreateEntity<OrderItem> | Partial<OrderItem>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<OrderItem>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<OrderItem>, customId?: string): Promise<OrderItem> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const orderItemService = new OrderItemService();
