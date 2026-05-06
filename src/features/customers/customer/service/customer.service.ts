import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Customer } from '../model/customer.model';

export class CustomerService extends FirebaseCrudService<Customer> {
  constructor() {
    super('customers');
  }

  async validateRelations(data: CreateEntity<Customer> | Partial<Customer>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Customer>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Customer>, customId?: string): Promise<Customer> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const customerService = new CustomerService();
