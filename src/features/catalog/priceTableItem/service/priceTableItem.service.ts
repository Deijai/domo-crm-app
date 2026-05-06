import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { PriceTableItem } from '../model/priceTableItem.model';

export class PriceTableItemService extends FirebaseCrudService<PriceTableItem> {
  constructor() {
    super('priceTableItems');
  }

  async validateRelations(data: CreateEntity<PriceTableItem> | Partial<PriceTableItem>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<PriceTableItem>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<PriceTableItem>, customId?: string): Promise<PriceTableItem> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const priceTableItemService = new PriceTableItemService();
