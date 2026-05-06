import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { CustomerContact } from '../model/customerContact.model';

export class CustomerContactService extends FirebaseCrudService<CustomerContact> {
  constructor() {
    super('customerContacts');
  }

  async validateRelations(data: CreateEntity<CustomerContact> | Partial<CustomerContact>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<CustomerContact>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<CustomerContact>, customId?: string): Promise<CustomerContact> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const customerContactService = new CustomerContactService();
