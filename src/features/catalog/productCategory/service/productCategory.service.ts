import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ProductCategory } from '../model/productCategory.model';

export class ProductCategoryService extends FirebaseCrudService<ProductCategory> {
  constructor() {
    super('productCategories');
  }

  async validateRelations(data: CreateEntity<ProductCategory> | Partial<ProductCategory>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ProductCategory>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ProductCategory>, customId?: string): Promise<ProductCategory> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const productCategoryService = new ProductCategoryService();
