import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { AccessLog } from '../model/accessLog.model';

export class AccessLogService extends FirebaseCrudService<AccessLog> {
  constructor() {
    super('accessLogs');
  }

  async validateRelations(data: CreateEntity<AccessLog> | Partial<AccessLog>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<AccessLog>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<AccessLog>, customId?: string): Promise<AccessLog> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const accessLogService = new AccessLogService();
