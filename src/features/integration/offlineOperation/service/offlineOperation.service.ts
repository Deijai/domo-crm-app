import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { OfflineOperation } from '../model/offlineOperation.model';

export class OfflineOperationService extends FirebaseCrudService<OfflineOperation> {
  constructor() {
    super('offlineOperations');
  }

  async validateRelations(data: CreateEntity<OfflineOperation> | Partial<OfflineOperation>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<OfflineOperation>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<OfflineOperation>, customId?: string): Promise<OfflineOperation> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const offlineOperationService = new OfflineOperationService();
