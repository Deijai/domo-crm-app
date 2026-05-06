import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Product } from '../model/product.model';

export class ProductService extends FirebaseCrudService<Product> {
  constructor() {
    super('products');
  }

  async validateRelations(data: CreateEntity<Product> | Partial<Product>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Product>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Product>, customId?: string): Promise<Product> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const productService = new ProductService();
