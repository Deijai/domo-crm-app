import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ProductBrand } from '../model/productBrand.model';

export class ProductBrandService extends FirebaseCrudService<ProductBrand> {
  constructor() {
    super('productBrands');
  }

  async validateRelations(data: CreateEntity<ProductBrand> | Partial<ProductBrand>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ProductBrand>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ProductBrand>, customId?: string): Promise<ProductBrand> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const productBrandService = new ProductBrandService();
