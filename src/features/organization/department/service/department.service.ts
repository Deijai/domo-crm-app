import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Department } from '../model/department.model';

export class DepartmentService extends FirebaseCrudService<Department> {
  constructor() {
    super('departments');
  }

  async validateRelations(data: CreateEntity<Department> | Partial<Department>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Department>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Department>, customId?: string): Promise<Department> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const departmentService = new DepartmentService();
