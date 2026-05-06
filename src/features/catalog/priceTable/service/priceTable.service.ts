import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { PriceTable } from '../model/priceTable.model';

export class PriceTableService extends FirebaseCrudService<PriceTable> {
  constructor() {
    super('priceTables');
  }

  async validateRelations(data: CreateEntity<PriceTable> | Partial<PriceTable>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<PriceTable>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<PriceTable>, customId?: string): Promise<PriceTable> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const priceTableService = new PriceTableService();
