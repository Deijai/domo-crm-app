import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Tenant } from '../model/tenant.model';

export class TenantService extends FirebaseCrudService<Tenant> {
  constructor() {
    super('tenants');
  }

  async validateRelations(data: CreateEntity<Tenant> | Partial<Tenant>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Tenant>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Tenant>, customId?: string): Promise<Tenant> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const tenantService = new TenantService();
