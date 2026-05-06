import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { CustomerStatus } from '../model/customerStatus.model';

export class CustomerStatusService extends FirebaseCrudService<CustomerStatus> {
  constructor() {
    super('customerStatuses');
  }

  async validateRelations(data: CreateEntity<CustomerStatus> | Partial<CustomerStatus>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<CustomerStatus>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<CustomerStatus>, customId?: string): Promise<CustomerStatus> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const customerStatusService = new CustomerStatusService();
