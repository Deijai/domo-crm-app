import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { UserRole } from '../model/userRole.model';

export class UserRoleService extends FirebaseCrudService<UserRole> {
  constructor() {
    super('userRoles');
  }

  async validateRelations(data: CreateEntity<UserRole> | Partial<UserRole>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<UserRole>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<UserRole>, customId?: string): Promise<UserRole> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const userRoleService = new UserRoleService();
