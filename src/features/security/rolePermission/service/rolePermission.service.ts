import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { RolePermission } from '../model/rolePermission.model';

export class RolePermissionService extends FirebaseCrudService<RolePermission> {
  constructor() {
    super('rolePermissions');
  }

  async validateRelations(data: CreateEntity<RolePermission> | Partial<RolePermission>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<RolePermission>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<RolePermission>, customId?: string): Promise<RolePermission> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const rolePermissionService = new RolePermissionService();
