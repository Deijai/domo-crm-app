import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { AuditLog } from '../model/auditLog.model';

export class AuditLogService extends FirebaseCrudService<AuditLog> {
  constructor() {
    super('auditLogs');
  }

  async validateRelations(data: CreateEntity<AuditLog> | Partial<AuditLog>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<AuditLog>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<AuditLog>, customId?: string): Promise<AuditLog> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const auditLogService = new AuditLogService();
