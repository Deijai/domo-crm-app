import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { DeviceSession } from '../model/deviceSession.model';

export class DeviceSessionService extends FirebaseCrudService<DeviceSession> {
  constructor() {
    super('deviceSessions');
  }

  async validateRelations(data: CreateEntity<DeviceSession> | Partial<DeviceSession>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<DeviceSession>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<DeviceSession>, customId?: string): Promise<DeviceSession> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const deviceSessionService = new DeviceSessionService();
