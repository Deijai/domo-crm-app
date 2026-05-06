import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ChangeLog } from '../model/changeLog.model';

export class ChangeLogService extends FirebaseCrudService<ChangeLog> {
  constructor() {
    super('changeLogs');
  }

  async validateRelations(data: CreateEntity<ChangeLog> | Partial<ChangeLog>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ChangeLog>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ChangeLog>, customId?: string): Promise<ChangeLog> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const changeLogService = new ChangeLogService();
