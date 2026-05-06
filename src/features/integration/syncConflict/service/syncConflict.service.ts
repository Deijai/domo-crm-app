import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { SyncConflict } from '../model/syncConflict.model';

export class SyncConflictService extends FirebaseCrudService<SyncConflict> {
  constructor() {
    super('syncConflicts');
  }

  async validateRelations(data: CreateEntity<SyncConflict> | Partial<SyncConflict>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<SyncConflict>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<SyncConflict>, customId?: string): Promise<SyncConflict> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const syncConflictService = new SyncConflictService();
