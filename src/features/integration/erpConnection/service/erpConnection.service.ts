import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { ErpConnection } from '../model/erpConnection.model';

export class ErpConnectionService extends FirebaseCrudService<ErpConnection> {
  constructor() {
    super('erpConnections');
  }

  async validateRelations(data: CreateEntity<ErpConnection> | Partial<ErpConnection>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<ErpConnection>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<ErpConnection>, customId?: string): Promise<ErpConnection> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const erpConnectionService = new ErpConnectionService();
