import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { CustomerAddress } from '../model/customerAddress.model';

export class CustomerAddressService extends FirebaseCrudService<CustomerAddress> {
  constructor() {
    super('customerAddresses');
  }

  async validateRelations(data: CreateEntity<CustomerAddress> | Partial<CustomerAddress>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<CustomerAddress>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<CustomerAddress>, customId?: string): Promise<CustomerAddress> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const customerAddressService = new CustomerAddressService();
