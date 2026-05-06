import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { SyncQueue } from '../model/syncQueue.model';

export class SyncQueueService extends FirebaseCrudService<SyncQueue> {
  constructor() {
    super('syncQueues');
  }

  async validateRelations(data: CreateEntity<SyncQueue> | Partial<SyncQueue>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<SyncQueue>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<SyncQueue>, customId?: string): Promise<SyncQueue> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const syncQueueService = new SyncQueueService();
