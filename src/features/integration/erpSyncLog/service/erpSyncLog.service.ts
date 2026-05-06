import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ErpSyncLog } from '../model/erpSyncLog.model';

export class ErpSyncLogService extends FirebaseCrudService<ErpSyncLog> {
  constructor() {
    super('erpSyncLogs');
  }

  async validateRelations(data: CreateEntity<ErpSyncLog> | Partial<ErpSyncLog>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ErpSyncLog>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ErpSyncLog>, customId?: string): Promise<ErpSyncLog> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const erpSyncLogService = new ErpSyncLogService();
