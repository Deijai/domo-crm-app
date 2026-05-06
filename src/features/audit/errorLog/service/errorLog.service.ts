import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ErrorLog } from '../model/errorLog.model';

export class ErrorLogService extends FirebaseCrudService<ErrorLog> {
  constructor() {
    super('errorLogs');
  }

  async validateRelations(data: CreateEntity<ErrorLog> | Partial<ErrorLog>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ErrorLog>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ErrorLog>, customId?: string): Promise<ErrorLog> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const errorLogService = new ErrorLogService();
