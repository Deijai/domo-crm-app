import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Role } from '../model/role.model';

export class RoleService extends FirebaseCrudService<Role> {
  constructor() {
    super('roles');
  }

  async validateRelations(data: CreateEntity<Role> | Partial<Role>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Role>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Role>, customId?: string): Promise<Role> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const roleService = new RoleService();
