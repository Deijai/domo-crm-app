import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Permission } from '../model/permission.model';

export class PermissionService extends FirebaseCrudService<Permission> {
  constructor() {
    super('permissions');
  }

  async validateRelations(data: CreateEntity<Permission> | Partial<Permission>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Permission>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Permission>, customId?: string): Promise<Permission> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const permissionService = new PermissionService();
